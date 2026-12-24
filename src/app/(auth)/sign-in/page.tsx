"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import * as z from "zod";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signInSchema } from "@/schemas/signInSchema";
import { signIn } from "next-auth/react";


export default function SignInPage() {

  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(signInSchema),
  });


  const onSubmit = async (data: z.infer<typeof signInSchema>) => {
    const result=await signIn('credentials',{
      redirect:false,
      identifier:data.username,
      password: data.password
    })
    if (result?.error){
      toast.error("Signin failed", {
              description: "Incorrect Username or Password",
            });
    }
    if (result?.url) {
      if (result.error=='CredentialsSignin') {
        toast.error("Signin failed", {
              description: "Incorrect Username or Password",
            });
      }else{
        toast.error("Error", {
              description: result.error,
            });
      }
      router.replace('/dashboard')
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Join True Feedback
          </h1>
          <p className="mb-4">Sign in to start your anonymous adventure</p>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <Controller
            name="username"
            control={form.control}
            render={({ field }) => (
              <Field>
                <FieldLabel>Email or Username</FieldLabel>
                <Input {...field} name="username" placeholder="you@example.com or username" />
                <FieldError />
              </Field>
            )}
          />

          <Controller
            name="password"
            control={form.control}
            render={({ field }) => (
              <Field>
                <FieldLabel>Password</FieldLabel>
                <Input type="password" {...field} name="password" placeholder="Enter your password" />
                <FieldError />
              </Field>
            )}
          />
            <Button type="submit" className='w-full' disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  Please wait
                </>
              ) : (
                'Sign In'
              )}
            </Button>
            <div className="text-center mt-4">
          <p>
            Don't have an account?{' '}
            <Link href="/sign-up" className="text-blue-600 hover:text-blue-800">
              Sign Up
            </Link>
          </p>
        </div>
        </form>
      </div>
    </div>
  );
}
