import api from "@/lib/lib";
import { isAxiosError } from "axios";
import { type ConfirmToken, type UserRegistrationForm, type RequestConfirmationCodeForm, type UserLoginForm, type ForgotPasswordForm, type NewPasswordForm, type User, userSchema} from "@/types";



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
};

export async function confirmAccount(formData:ConfirmToken) {
    try{
       const url = "/auth/confirm-account" // url
       const { data } = await api.post<string>(url, formData); // peticion post, se pasa la url y la data que viene del formulario
       return data;
    }catch(error){
      if(isAxiosError(error) && error.response){
        throw new Error(error.response.data.error)
      }
    }
};

export async function requestConfirmationCode(formData:RequestConfirmationCodeForm) {
    try{
       const url = "/auth/request-code" // url
       const { data } = await api.post<string>(url, formData); // peticion post, se pasa la url y la data que viene del formulario
       return data;
    }catch(error){
      if(isAxiosError(error) && error.response){
        throw new Error(error.response.data.error)
      }
    }
};

export async function authenticateUser(formData:UserLoginForm) {
    try{
       const url = "/auth/login" // url
       const { data } = await api.post<string>(url, formData); // peticion post, se pasa la url y la data que viene del formulario
       localStorage.setItem("AUTH_TOKEN", data) // Se guarda en localStorage
       //console.log(data)
       return data;
    }catch(error){
      if(isAxiosError(error) && error.response){
        throw new Error(error.response.data.error)
      }
    }
};

export async function forgotPassword(formData:ForgotPasswordForm) {
    try{
       const url = "/auth/forgot-password" // url
       const { data } = await api.post<string>(url, formData); // peticion post, se pasa la url y la data que viene del formulario
       return data;
    }catch(error){
      if(isAxiosError(error) && error.response){
        throw new Error(error.response.data.error)
      }
    }
};

export async function validateToken(formData:ConfirmToken) {
    try{
       const url = "/auth/validate-token" // url
       const { data } = await api.post<string>(url, formData); // peticion post, se pasa la url y la data que viene del formulario
       return data;
    }catch(error){
      if(isAxiosError(error) && error.response){
        throw new Error(error.response.data.error)
      }
    }
};

export async function updatePasswordWithToken({formData, token}:{formData: NewPasswordForm, token: ConfirmToken["token"]}) {
    try{
       const url = `/auth/update-password/${token}` // url
       const { data } = await api.post<string>(url, formData); // peticion post, se pasa la url y la data que viene del formulario
       return data;
    }catch(error){
      if(isAxiosError(error) && error.response){
        throw new Error(error.response.data.error)
      }
    }
};

export async function getUser() {
    try{
       const { data } = await api<User>("/auth/user ");
       const response = userSchema.safeParse(data)
       // console.log(response)
       if(response.success){
          return response.data
       }
       return data
    }catch(error){
       if(isAxiosError(error) && error.response){
        throw new Error(error.response.data.error)
      }
    }
}
