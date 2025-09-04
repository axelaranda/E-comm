function LoginForm () {
    return (
        <form className="flex flex-col font-roboto">
            <label htmlFor="">Correo electrónico</label>
            <input type="email"/>
            <label htmlFor="">Contraseña</label>
            <input type="password"/>
            <button>Ingresá</button>
        </form>
    )
}

export default LoginForm

