import { BASE_URL } from "../config/env"

export const login = async (email: string, password: string) => {
   const response = await fetch(`${BASE_URL}/auth/login`, {
     method: "POST",
     headers: {
       "Content-Type": "application/json",
     },
     body: JSON.stringify({ email, password }),
   }).catch((error) => {
     console.error("Login request failed", error)
     throw error
     //הפניה לדף שגיאה
   })
return response.json()

}
export const register = async (name: string,  email: string, password: string) => {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  }).catch((error) => {
    console.error("Register request failed", error)
    throw error
    //הפניה לדף שגיאה
  })
return response.json()
}

