import { getServerSession,User } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/user";

export async function POST(request:Request) {
    await dbConnect()
    const session = await getServerSession(authOptions)
    const user:User=session?.user
    if(!session || !session.user){
        return Response.json(
                {
                    success:false,
                    message:"Not Authenticated"
                },{status:401}
            )
    }
    const userId=user._id;
    const {acceptMessages}=await request.json()
    try {
        const updatedUser=await UserModel.findByIdAndUpdate(
            userId,
            {isAcceptingMessage:acceptMessages},
            {new:true}
        )
        if (!updatedUser) {
            return Response.json(
                {
                    success:false,
                    message:"Verification code has expired, please signup again to get a new code"
                },{status:400}
            )
        }
        return Response.json(
                {
                    success:true,
                    message:"Message acceptance status updated successfully",
                    updatedUser
                },{status:200}
            )
    } catch (error) {
        console.log("failed to update user status to accept messages")
        return Response.json(
                {
                    success:false,
                    message:"failed to update user status"
                },{status:500}
            )
    }

}

export async function name(request:Request) {
    await dbConnect()
    const session = await getServerSession(authOptions)
    const user:User=session?.user
    if(!session || !session.user){
        return Response.json(
                {
                    success:false,
                    message:"Not Authenticated"
                },{status:401}
            )
    }
    const userId=user._id;
    const foundUser=await UserModel.findById(userId)
    try {
        
    if (!foundUser) {
            return Response.json(
                {
                    success:false,
                    message:"User not found"
                },{status:404}
            )
        }  
    return Response.json(
                {
                    success:true,
                    isAccepisAcceptingMessage:foundUser.isAcceptingMessage
                },{status:200}
            ) 
    } catch (error) {
        console.log("failed to update user status to accept messages")
        return Response.json(
                {
                    success:false,
                    message:"error in getting message acceptance status"
                },{status:500}
            )
    }
}