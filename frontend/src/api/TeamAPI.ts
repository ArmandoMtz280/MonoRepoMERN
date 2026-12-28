import { isAxiosError } from "axios";
import api from "@/lib/lib";
import { type TeamMember, type TeamMemberForm, type Project, teamMembersSchema } from "@/types";

// Busca usuario por email
export async function findUserByEmail({projectId, formData} : {projectId: Project["_id"], formData: TeamMemberForm}) {
    try{
      const url = `/projects/${projectId}/team/find`;
      const {data} = await api.post(url, formData)
      console.log(data)
      return data
    }catch(error){
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
};

// Agrega a los usuarios por ID la funcion recibe id del proyecto y id de usuario que se va agreagar al team
export async function addUserToProject({projectId, id} : {projectId: Project["_id"], id: TeamMember["_id"]}) {
    try{
      const url = `/projects/${projectId}/team/`;
      const {data} = await api.post<string>(url, {id})
      console.log(data)
      return data
    }catch(error){
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
};

// Agrega a los usuarios por ID la funcion recibe id del proyecto y id de usuario que se va agreagar al team
export async function removeUserFromProject({projectId, userId} : {projectId: Project["_id"], userId: TeamMember["_id"]}) {
    try{
      const url = `/projects/${projectId}/team/${userId}`;
      const {data} = await api.delete<string>(url)
      console.log(data)
      return data
    }catch(error){
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
};

// Trae la informacion de quien esta en el proyecto para mostarlo en pantalla
export async function getProjecTeam(projectId: Project["_id"]) {
    try{
      const url = `/projects/${projectId}/team/`;
      const {data} = await api(url)
      const response = teamMembersSchema.safeParse(data)
      if(response.success){
        return response.data  
      }
    }catch(error){
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
};