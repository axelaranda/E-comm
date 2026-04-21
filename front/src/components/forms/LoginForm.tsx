"use client"
import { useAuth } from "@/app/contexto/AuthContext"
import { loginUser } from "@/services/auth.services"
import { LoginFormValuesTypes, loginInitialValues, loginValidations } from "@/validators/loginSchema"
import { useFormik } from "formik"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ToastProvider"

function LoginForm () {
    const {setDataUser} = useAuth()
    const router = useRouter()
    const { success, error } = useToast()

    const formik = useFormik<LoginFormValuesTypes>({
        initialValues: loginInitialValues,
        validationSchema: loginValidations,
        validateOnMount: true,
        onSubmit: async(values, {resetForm, setSubmitting}) => {
      try {
        const response = await loginUser(values);
        setDataUser(response);
        success("Sesión iniciada exitosamente 🎉")
        router.replace("/"); 
        resetForm();
      } catch (e: any) {
        if(e?.status === 400 && e?.message.toLowerCase().includes("user does not exist")) {
          error("Usuario inexistente")
        } 
        if(e?.status === 400 && e?.message.toLowerCase().includes("invalid password")) {
          error("Datos incorrectos")
        }
        else {
        error("No pudimos iniciar tu sesión. Intentá de nuevo")
        }
      } finally {
        setSubmitting(false);
      }
        }
    })

    return (
        <form className="flex flex-col font-roboto bg-custom-light p-6 border rounded-xl text-custom-dark" onSubmit={formik.handleSubmit}>
            <label htmlFor="email">Correo electrónico</label>
            <input 
            className="border rounded-xl px-2 py-1"
            id="email" 
            name="email" 
            type="email" 
            autoComplete="email" 
            required
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            />
            {formik.errors.email && formik.touched.email ? <p id="email-error" className="text-red-600">
            {formik.errors.email}</p> : null}
            <label htmlFor="password">Contraseña</label>
            <input 
            className="border rounded-xl px-2 py-1"
            id="password"
            name="password"
            type="password"
            required
            value={formik.values.password}       
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            />
            {formik.errors.password && formik.touched.password ? <p id="password-error" className="text-red-600">
            {formik.errors.password}</p> : null}
          <button type="submit" disabled={formik.isSubmitting || !formik.isValid}
          className={`inline-flex items-center justify-center
                  py-2
                  mt-4
                  text-custom-dark 
                  font-poppins 
                  rounded-xl 
                  shadow-md 
                  hover:shadow-lg 
                  transition 
                  duration-300 
                  ease-in-out
                  ${ 
                    formik.isSubmitting || !formik.isValid
                    ? 'bg-green-400 cursor-not-allowed opacity-70'
                    : 'bg-green-700 hover:bg-green-400 hover:shadow-lg cursor-pointer'
                  }`}
            >{formik.isSubmitting ? "Iniciando sesión..." : "Iniciá sesión"}</button>
             <h3 className="font-roboto mt-4">¿No tenés cuenta?</h3>
             <Link href="/registro"
             className="inline-flex items-center justify-center
                  py-2
                  mt-4
                  bg-custom-ultralight 
                  text-custom-dark 
                  font-poppins 
                  rounded-xl 
                  shadow-md 
                  hover:bg-blue-400
                  hover:shadow-lg 
                  transition 
                  duration-300 
                  ease-in-out
                  cursor-pointer"
            >Formulario de registro</Link>
        </form>
    )
}

export default LoginForm

