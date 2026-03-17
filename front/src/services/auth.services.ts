/* eslint-disable @typescript-eslint/no-explicit-any */
import { LoginFormValuesTypes } from "@/validators/loginSchema";
import { RegisterFormValuesTypes } from "@/validators/registerSchema";

export const registerUser = async (userData: RegisterFormValuesTypes) => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/register`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData)
        });
           if (!response.ok) {
        throw new Error("Registro fallido")
    }

    return response.json();
};

export const loginUser = async (userData: LoginFormValuesTypes) => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/login`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData)
        });
            if (!response.ok) {
        throw new Error("Login fallido")
    }

    return response.json();
};        
