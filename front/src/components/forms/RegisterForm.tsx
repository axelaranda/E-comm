import { useFormik } from "formik"

function RegisterForm () {
  const formik = useFormik<>({});
    return (
      <form className="flex flex-col">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" />
        <label htmlFor="password">Contraseña</label>
        <input id="password" name="password" type="password" />
        <label htmlFor="password">Confirmar contraseña</label>
        <input id="confirmPassword" name="confirmPassword" type="password" />
        <label htmlFor="name">Nombre</label>
        <input id="name" name="name" type="string" />
        <label htmlFor="address">Dirección</label>
        <input id="address" name="address" type="string" />
        <label htmlFor="phone">Celular</label>
        <input id="phone" name="phone" type="string" />
        <button>Registrate</button>
      </form>
    )
}

export default RegisterForm

