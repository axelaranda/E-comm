"use client"
import RegisterForm from "@/components/forms/RegisterForm"
import { useAuth } from "../contexto/AuthContext"

function Registro () {
   const {dataUser} = useAuth()

    return (
        <div className="bg-custom-medium">
          <div className="mx-auto w-full md:w-1/2 lg:w-1/3 bg-custom-medium p-6 mb-32 mt-30">
            <h1 className="text-3xl font-poppins text-custom-ultralight bg-custom-medium py-2 px-6 mb-3 text-center">Registrate</h1>
            {!dataUser && <RegisterForm/>}
          </div>
        </div>
    )
}

export default Registro


