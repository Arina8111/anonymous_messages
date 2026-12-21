import { resend } from '@/lib/resend';
import  VerificationEmail from "../../emails/verificationEmail";
import { ApiResponse } from '@/types/apiResponse';
import { string } from 'zod';

export async function sendVerificationEmail(    
    email:string,
    username: string,
    verifyCode:string
): Promise<ApiResponse>{
    try {
    const { error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'Anonymous messages | Verification Code',
      react: VerificationEmail({username,otp:verifyCode}),
    });
    if (error) {
        console.error("Error sending verification email", error);
        return {success:false,message:'Failed to send verification email'}
    }
    return {success:true,message:'Verification email send succesfully'}
    } catch (emailError) {
        console.log("Error sending verification email",emailError);
        return {success:false,message:'failed to send verification email'}
    }
}
