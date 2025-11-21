"use client"
import React from 'react'
import AuthLoginForm from "@/components/ui/auth-login-form";
import { useRouter } from 'next/navigation';

const LoginPage = () => {
    const router = useRouter();

    const onLogin = () => router.push("/")
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <AuthLoginForm
        onSubmit={async ({ email, password }) => onLogin()}
        onSocialLogin={(provider) => onLogin()}
        showRememberMe={true}
        showSocialLogin={true}
        className="w-[25%]"
      />
    </div>
  )
}

export default LoginPage
