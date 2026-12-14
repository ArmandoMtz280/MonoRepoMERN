import { Request, Response } from "express";
import User from "../models/User"
import { hashPassword } from "../routes/utils/auth";
import Token from "../models/Token";
import { generateToken } from "../routes/utils/token";
import { transporter } from "../config/nodemailer";


export class AuthController{
    
   static createAccount = async (req: Request, res: Response) => {
      try{
         const { password, email } = req.body

         // Prevenir duplicados 
         const userExists = await User.findOne({email})
         if(userExists){
            const error = new Error("El usuario ya esta registrado")
            return res.status(409).json({error: error.message})
         }
         // Crea un Usuario
         const user = new User(req.body);
         // Hash password
         user.password = await hashPassword(password);
         // Genera Token
         const token = new Token();
         token.token = generateToken();
         token.user = user._id
         console.log(token.user)
         // enviar email
         await transporter.sendMail({
            from: "Private Person <from@example.com>",
            to: "A Test User <to@example.com>",
            subject: "Hello from Mailtrap",
            text: "Esta es un email de prueba"
         });
         
        
         await Promise.allSettled([user.save(), token.save()])

         res.send("Cuenta Creada, revisa tu email para cconfirmarlo")
      }catch(error){
         res.status(500).json({error: "Hubo un error"})
      }
   }

}