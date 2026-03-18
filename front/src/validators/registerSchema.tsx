import * as Yup from "yup"

export interface RegisterFormValuesTypes {
    email: string;
    password: string; 
    confirmPassword?: string; 
    name: string;
    address: string;
    phone: string;
}

export const RegisterInitialValues: RegisterFormValuesTypes = {
    email: "",
    password: "",
    confirmPassword: "", 
    name: "",
    address: "",
    phone: "",
}

export const RegisterValidations = Yup.object({
    email: Yup.string()
    .email("Email inválido")
    .required("El email es obligatorio"),
    password: Yup.string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .required("La constraseña es obligatoria")
    .test("no-spaces", "La contraseña no puede contener espacios", (value) => { return value ? !/\s/.test(value) : true})
    .matches(/[0-9]/, "La contraseña debe tener al menos un número")
    .matches(/[!@#$%^&*(),.?":{}|<>_\-\[\]]/, "La contraseña debe tener al menos un caracter especial"),
    confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "La contraseña debe ser igual a la anterior")
    .required("Confirmar la contraseña es obligatorio"),
    name: Yup.string()
    .required("El nombre es obligatorio")
    .max(12, "El nombre de usuario no puede tener más de 12 caracteres"),
    address: Yup.string()
    .required("La dirección es obligatoria"),
    phone: Yup.string()
    .required("El número telefónico es obligatorio")
    .matches(/^(?:\d{10}|\d{12})$/, "El teléfono debe tener 10 o 12 cifras y solo números"),
})

