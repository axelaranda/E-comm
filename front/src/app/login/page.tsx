import LoginForm from "@/components/forms/LoginForm"

function Login () {
    return (
        <div className="flex flex-col w-screen items-center justify-center">
            <h1 className="text-3xl">Inicia sesión</h1>
            <LoginForm/>
        </div>
    )
}

export default Login
