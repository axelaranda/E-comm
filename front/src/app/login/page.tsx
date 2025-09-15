"use client"
import LoginForm from "@/components/forms/LoginForm"
import { useAuth } from "../context/AuthContext"

function Login () {

   const {dataUser} = useAuth()

    return (
        <div className="bg-custom-ultralight">
          <div className="mx-auto w-full md:w-1/2 lg:w-1/3 bg-custom-ultralight p-6">
            <h1 className="text-3xl font-roboto bg-custom-medium border rounded-full py-2 px-6 mb-3 text-center">Iniciá sesión</h1>
            {!dataUser && <LoginForm/>}
          </div>
        </div>
    )
}

export default Login
