import AddMemberModal from "@/components/team/AddMemberModal";
import { Link, useNavigate, useParams } from "react-router-dom";



export default function ProjectTeamView(){

    const navigate = useNavigate();

    const params = useParams();
    const projectId = params.projectId! 
    console.log(params.projectId)

   return(
      <>
      
         <h1 className="text-5xl font-black">Administrar Equipo</h1>
         <p className="text-2xl font-light text-gray-500 mt-5">Administra el equipo de trabajo para este proyecto</p>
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
            onClick={() => navigate("?addMember=true")}            
            >Agregar Colaboradores</button> 

            <Link
              to={`/projects/${projectId}`}
               className="bg-fuchsia-600
                        hover:bg-purple-700 
                        px-10 py-3 
                        text-white 
                        text-xl 
                        font-bold 
                        cursor-pointer 
                        transition-colors"
              >
              Volver a proyecto
            </Link>
         </nav>

         <AddMemberModal />
      </>
   );
};