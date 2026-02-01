import { userDbUtils } from "../utils/db.utils";
import { sendEmail } from "../utils/email.utils";
import { emailSubjects, generateOtp, retryFunction } from "../utils/genera.utils";
import { userTokenUtils } from "../utils/toke.utils";




///// Controller function for the user login and register ---------------------------------/
export const loginUser = async (req: any, res: any) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: 'Email is required', success: false, data: null, jwtToken: null });
        }
        /// generating the otp for the user --------------------------------/
        const otp = generateOtp();
        /// creating the user in db with the utils function -----------------------/
        const user = await userDbUtils.createUser({ email, otp });
        if (!user) {
            return res.status(500).json({ message: 'Failed to create or find user', success: false, data: null, jwtToken: null });
        }
        /// generating the jwt token for the user --------------------------------/
        const jwtToken = userTokenUtils.generateJwtToken(user);
        /// sending the email to the user with the otp --------------------------------/
        try {
             sendEmail(user.email, emailSubjects.verifyEmail, {
                template: 'otp',
                variables: { code: String(otp), expiresIn: '10 minutes' },
            });
        } catch (_) {
            //// Retry the function 3 times --------------------------------/
            retryFunction(async () => {
                sendEmail(user.email, emailSubjects.verifyEmail, {
                    template: 'otp',
                    variables: { code: String(otp), expiresIn: '10 minutes' },
                });
            }, 2);
        }
        return res.status(200).json({ message: 'User created successfully', success: true, data: user, jwtToken });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error',success: false,data:null,jwtToken:null });
    }
    
};



///// Controller function for the otp verification ---------------------------------/
export const verifyOtp = async (req: any, res: any) => {
    try {
        const { userId,jwtToken } = req.user;
        const { email, otp } = req.body;
        if (!email || !otp || !userId) {
            return res.status(400).json({ message: 'Email and otp are required', success: false, data: null, jwtToken: null });
        };
        //// finding the user in db with the utils function --------------------------------/
        const user = await userDbUtils.findUserById(userId);
        if (!user) {
            return res.status(400).json({ message: 'User not found', success: false, data: null, jwtToken: null });
        };
        //// Otp matching -----------------------------------------------------------------/
        if (user.otp !== otp) {
            return res.status(400).json({ message: 'Invalid otp', success: false, data: null, jwtToken: null });
        };
        //// Updating the user in db with the utils function --------------------------------/
        const updatedUser = await userDbUtils.updateUser({ ...user, otp: null });
        if (!updatedUser) {
            return res.status(400).json({ message: 'Failed to Login', success: false, data: null, jwtToken: null });
        };
        return res.status(200).json({ message: 'Login successful', success: true, data: updatedUser, jwtToken: jwtToken });
        //// Generating the jwt token for the user --------------------------------/
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error',success: false,data:null,jwtToken:null });
    }
}