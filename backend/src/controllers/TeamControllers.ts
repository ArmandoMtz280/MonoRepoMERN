import { Request, Response } from "express"
import User from "../models/User"



export class TeamMemberController {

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
    }
}