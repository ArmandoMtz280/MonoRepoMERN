import { Request, Response } from "express"
import User from "../models/User"
import Project from "../models/Project";



export class TeamMemberController {

    // Busca colaborador por email
    static findMemberByEmail = async (req: Request, res: Response ) => {
       
        const {email} = req.body;

        // Buscar email de usuario en BD
        const user = await User.findOne({email}).select("id name email")
        // Validacion, si user no es encontrado
        if(!user){
            const error = new Error("Usuario no encontrado")
            return res.status(404).json({error: error.message})
        }

        res.json(user)
    };
    
    // Obtiene el team
    static getProjectTeam = async (req: Request, res: Response ) => {
        const project = await Project.findById(req.project._id).populate({
            path: "team",
            select: "id name email"
        }); // se hace consulta para obtener el proyecto y revisar los colaboradores
        res.json(project.team)
    }
    
    // agrega colaborador por id
    static addMemberById = async (req: Request, res: Response ) => {

        const { id } = req.body; // Se extare id del request
        //console.log(id)

        // Buscar id de usuario en BD
        const user = await User.findById(id).select("id")
        // Validacion, si user no es encontrado
        if(!user){
            const error = new Error("Usuario no encontrado")
            return res.status(404).json({error: error.message})
        }
        // Se valida que el usuario ya exista en el proyecto
        if(req.project.team.some(team => team.toString() === user._id.toString())){
            const error = new Error("El usuario ya esta en el proyecto")
            return res.status(409).json({error: error.message})
        }

        req.project.team.push(user._id) // se agrega al array de team
        await req.project.save() // se guarda en base de datos

        res.send("Usuario Agregado correctamente")
    };   
    
    static removeMemberById = async (req: Request, res: Response ) => {

        const { userId } = req.params

        // Se valida que el usuario ya exista en el proyecto
        if(!req.project.team.some(team => team.toString() === userId)){
            const error = new Error("El usuario no existe en el proyecto")
            return res.status(409).json({error: error.message})
        }

        req.project.team = req.project.team.filter(teamMember => teamMember.toString() !== userId)

        await req.project.save();

        res.send("Usuario Eliminado correctamente")

     };
        
}