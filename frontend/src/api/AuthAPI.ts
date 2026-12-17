import api from "@/lib/lib";
import { isAxiosError } from "axios";
import type { UserRegistrationForm } from "@/types";


export async function createAccount(formData:UserRegistrationForm) {
    try{
       const url = "/auth/create-account" // url
       const { data } = await api.post<string>(url, formData); // peticion post, se pasa la url y la data que viene del formulario
       return data;
    }catch(error){
      if(isAxiosError(error) && error.response){
        throw new Error(error.response.data.error)
      }
    }
}