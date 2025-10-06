/* eslint-disable @typescript-eslint/no-explicit-any */
import { LoginFormValuesTypes } from "@/validators/loginSchema";
import { RegisterFormValuesTypes } from "@/validators/registerSchema";

export const registerUser = async (userData: RegisterFormValuesTypes) => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/register`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData)
        });
        if(response.ok) {
            return response.json();
        } else{
            alert("¡Ups! No pudimos generar tu registro")
            throw new Error("Registro fallido")
        }
    } catch(error: any) {
        throw new Error(error)
    }
};

export const loginUser = async (userData: LoginFormValuesTypes) => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/login`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData)
        });
        if(response.ok) {
            return response.json();
        } else{
            alert("¡Ups! No pudimos loguearte")
            throw new Error("Login fallido")
        }
    } catch(error: any) {
        throw new Error(error)
    }
};
