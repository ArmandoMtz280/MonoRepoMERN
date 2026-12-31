import { getProjectByID } from "@/api/ProjectAPI";
import { useQuery } from "@tanstack/react-query";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import  AddTaskModal  from "../../components/task/AddTaskModal"
import TaskList from "@/components/task/TaskList";
import EditTaskData from "@/components/task/EditTaskData";
import TaskModalDetails from "@/components/task/TaskModalDetails";
import { useAuth } from "@/hooks/useAuth";
import { isManger } from "@/utils/policies";
import { useMemo } from "react";


export default function ProjectDetailsView () {


   const { data: user, isLoading: authLoading } = useAuth();
   const navigate = useNavigate();
   const params = useParams(); // hook useParams() para obtener los parametros de la URL
   const projectId = params.projectId!;
         // console.log(params)
         // console.log(projectId)


   /**
    * data: es la informacion 
    * isLoading: retorna un true mientras carga la im¿nformacion y false cuando termina
    * error: trae el error que viene desde el backend
    * isError: retorna true o false dependiendo si hay errores
    * retry: hace las consultas que se requieran, en false solo hace
    */      
   const { data, isLoading, isError } = useQuery({
      queryKey: ["project", projectId],
      queryFn: () => getProjectByID(projectId),
      retry: false, /** */
   });      

   const canEdith = useMemo(() => data?.manager === user?._id , [data, user]);
         console.log(canEdith)

   if(isLoading && authLoading) return "Cargando..."
   if(isError) return <Navigate to="/404" />
   if(data && user) return (
      <>
         <h1 className="text-5xl font-black">{data.projectName}</h1>
         <p className="text-2xl font-light text-gray-500 mt-5">{data.description}</p>
         {isManger(data.manager, user._id) && (
            <nav className="my-5 flex gap-3">
               <button
                  type="button"
                  className="bg-purple-400
                        hover:bg-purple-500 
                        px-10 py-3 
                        text-white 
                        text-xl 
                        font-bold 
                        cursor-pointer 
                        transition-colors"
                  onClick={() => navigate("?newTask=true")}
               >Agregar Tarea</button>

               <Link
                  to={"team"}
                  className="bg-fuchsia-600
                        hover:bg-purple-700 
                        px-10 py-3 
                        text-white 
                        text-xl 
                        font-bold 
                        cursor-pointer 
                        transition-colors"
               >
                  Colaboradores
               </Link>
            </nav>
         )}
         
         <TaskList
           tasks={data.tasks}
           canEdith={canEdith}
         />
         <AddTaskModal />
         <EditTaskData />
         <TaskModalDetails />
      </>
   );
};