/////// Exporting all the routes for the user //////
import { Router } from 'express';
import { loginUser, verifyOtp } from '../controllers/userController';


const router = Router();

///// Route for login and register the user ---------------------------------/
router.post('/login',loginUser);

//// Route for the otp verification ---------------------------------/
router.post('/verify-otp',verifyOtp);

export default router;