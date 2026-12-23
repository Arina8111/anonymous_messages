import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/user";
import {z} from "zod"
import {usernameValidation }from "@/schemas/signUpSchema"

const usernameQuerySchema=z.object({
    username:usernameValidation
})
export async function GET(request:Request) {
    try{
        const {searchParams} = new URL(request.url)
        const queryParam ={
            username:searchParams.get('username')
        }
        const result=usernameQuerySchema.safeParse(queryParam)
    if (!result.success) {
      const usernameErrors =z.treeifyError(result.error).properties?.username?.errors || [];

      return Response.json(
        {
          success: false,
          message:
            usernameErrors?.length > 0
              ? usernameErrors.join(', ')
              : 'Invalid query parameters',
        },
        { status: 400 }
      );
    }
    const {username} = result.data
    await dbConnect()
    const existingVerifiedUser=await UserModel.findOne({username,isVerified:true})
    if (existingVerifiedUser) {
      return Response.json(
        {
          success: false,
          message:"Username is already taken",
        },
        { status: 409 }
      );       
    }
    return Response.json(
        {
          success: true,
          message:"Username is unique"
        },
        { status: 200 }
      );
    }catch(error){
        console.error("Error checking username",error)
        return Response.json(
            {
                success:false,
                message:"Error Checking username"
            },{status:500}
        )
    }
}
