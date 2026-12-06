/* eslint-disable @next/next/no-img-element */
'use client'
import { NextPage } from "next";
import { FormLogin } from "../@components/FormLogin";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const Page: NextPage = ({ }) => {
  const router: AppRouterInstance = useRouter()
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-black-main relative z-10">
      <div className="w-full max-w-md bg-white-main p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Iniciar sesión</h2>

        <FormLogin
          router={router}
        />
      </div>
    </div>
  );
};

export default Page;
