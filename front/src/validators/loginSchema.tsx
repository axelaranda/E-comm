import * as Yup from "yup"

export interface LoginFormValuesTypes {
    email: string;
    password: string;
}

export const loginInitialValues: LoginFormValuesTypes = {
    email: "",
    password: "",
}

export const loginValidations = Yup.object({
    email: Yup.string()
    .email("Email inválido")
    .required("El email es obligatorio"),
    password: Yup.string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .required("La constraseña es obligatoria")
    .matches(/[0-9]/, "La contraseña debe tener al menos un número")
    .test("no-spaces", "La contraseña no puede contener espacios", (value) => { return value ? !/\s/.test(value) : true})
    .matches(/[!@#$%^&*(),.?":{}|<>_\-\[\]]/, "La contraseña debe tener al menos un caracter especial"),
})

