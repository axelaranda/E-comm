import LoginForm from "@/components/forms/LoginForm"

function Login () {
    return (
        <div className="flex flex-col w-screen items-center justify-center bg-custom-ultralight p-6">
            <h1 className="text-3xl font-roboto bg-custom-medium border rounded-xl py-2 px-6 mb-3">Iniciá sesión</h1>
            <LoginForm/>
        </div>
    )
}

export default Login
