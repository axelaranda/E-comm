"use client";
import { registerUser } from "@/services/auth.services";
import { RegisterFormValuesTypes, RegisterInitialValues, RegisterValidations } from "@/validators/registerSchema";
import { useFormik } from "formik"
import { useToast } from "@/components/ToastProvider"
import { useRouter } from "next/navigation"

function RegisterForm () {
  const { success, error } = useToast()
  const router = useRouter()

  const formik = useFormik<RegisterFormValuesTypes>({
    initialValues: RegisterInitialValues,
    validationSchema: RegisterValidations,
    validateOnMount: true,
    onSubmit: async(values, {resetForm, setSubmitting}) => {
      try {
        await registerUser(values);
        success("Registro exitoso 🎉");      
        resetForm();
        router.replace("/ingreso");                              
      } catch (e: any) {
        if(e?.status === 400 && e?.message.toLowerCase().includes("user already exists")) {
          error("Este email ya está registrado")
        } else {
        error("No pudimos registrarte. Intentá de nuevo"); 
        }
      } finally {
        setSubmitting(false);
      }
    }
  });
  
    return (
        <form className="flex flex-col font-roboto bg-custom-light p-6 border rounded-xl text-custom-dark" onSubmit={formik.handleSubmit}>
        <label htmlFor="email">Email</label>
        <input 
        className="border rounded-xl px-2 py-1"
        id="email" 
        name="email" 
        type="email" 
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
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
         />
            {formik.errors.password && formik.touched.password ? <p id="password-error" className="text-red-600">
            {formik.errors.password}</p> : null}
        <label htmlFor="confirmPassword">Confirmar contraseña</label>
        <input 
        className="border rounded-xl px-2 py-1"
        id="confirmPassword" 
        name="confirmPassword" 
        type="password" 
        value={formik.values.confirmPassword}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />
            {formik.errors.confirmPassword && formik.touched.confirmPassword ? <p id="confirmPassword-error" className="text-red-600">
            {formik.errors.confirmPassword}</p> : null}
        <label htmlFor="name">Nombre</label>
        <input 
        className="border rounded-xl px-2 py-1"
        id="name" 
        name="name" 
        type="string" 
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />
            {formik.errors.name && formik.touched.name ? <p id="name-error" className="text-red-600">
            {formik.errors.name}</p> : null}
        <label htmlFor="address">Dirección</label>
        <input 
        className="border rounded-xl px-2 py-1"
        id="address" 
        name="address" 
        type="string" 
        value={formik.values.address}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />
            {formik.errors.address && formik.touched.address ? <p id="address-error" className="text-red-600">
            {formik.errors.address}</p> : null}
        <label htmlFor="phone">Celular</label>
        <input 
        className="border rounded-xl px-2 py-1"
        id="phone" 
        name="phone" 
        type="string" 
        value={formik.values.phone}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        />
            {formik.errors.phone && formik.touched.phone ? <p id="phone-error" className="text-red-600">
            {formik.errors.phone}</p> : null}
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
            >{formik.isSubmitting ? "Registrandote..." : "Registrate"}</button>
      </form>
    )
}

export default RegisterForm

