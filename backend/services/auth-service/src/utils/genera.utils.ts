

////// Utils function which takes another function and call it 3 times unless it succeeds -------------------------/
export async function retryFunction<T>(func: () => Promise<T>, retries: number = 2): Promise<T> {
    return func().catch(async (error) => {
        if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, 1000));
            return retryFunction(func, retries - 1);
        }
        throw error;
    });
}


///// Function for generating the otp --------------------------------------/

export const generateOtp=()=>{
    return Math.floor(100000 + Math.random() * 900000);
}

///// Email subject mapping -------------------------------------/
export const emailSubjects={
    welcome:'Welcome to the app',
    resetPassword:'Reset your password',
    verifyEmail:'Verify your email',
    accountCreated:'Your account has been created',
    accountDeleted:'Your account has been deleted',
    accountUpdated:'Your account has been updated',
    accountLocked:'Your account has been locked',
    accountUnlocked:'Your account has been unlocked',
    accountExpired:'Your account has expired',
}