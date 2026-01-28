
///// Exporting all the user services --------------------------------------------/

import { LoginRequestBody, LoginResponse, OTPVerifyRequestBody, OTPVerifyResponse } from "../Interface/userInterface";


export const userService = {
    login: async (data:LoginRequestBody):Promise<LoginResponse> => {
        // Simulate API delay to show loading state
        await new Promise<void>((resolve) => {
            setTimeout(() => {
                resolve();
            }, 1500);
        });
        let loginData:LoginResponse={message:"Login successful",success:true,data:{...data,_id:'1234567890'}};
        return loginData;
    },
    otpVerify: async (data:OTPVerifyRequestBody):Promise<OTPVerifyResponse> => {
        // Simulate API delay to show loading state
        await new Promise<void>((resolve) => {
            setTimeout(() => {
                resolve();
            }, 1500);
        });
        let otpVerifyData:OTPVerifyResponse={message:"OTP verified",success:true,data:data};
        return otpVerifyData;
    },
};