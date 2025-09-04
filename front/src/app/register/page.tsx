import RegisterForm from "@/components/forms/RegisterForm"

function Register () {
    return (
        <div className="flex flex-col w-screen items-center justify-center bg-custom-ultralight p-6">
            <h1 className="text-3xl font-roboto bg-custom-medium border rounded-xl py-2 px-6 mb-3">Registrate</h1>
            <RegisterForm/>
        </div>
    )
}

export default Register


