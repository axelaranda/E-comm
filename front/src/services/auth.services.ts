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
           const data = await response.json()
           if (!response.ok) {
            throw{status: response.status, message: data.message || "Registro fallido"}
           }
           return data;
};

export const loginUser = async (userData: LoginFormValuesTypes) => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/login`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData)
        });
          const data = await response.json()
          if (!response.ok) {
            throw{status: response.status, message: data.message || "Login fallido"}
          }
          return data;
};        


