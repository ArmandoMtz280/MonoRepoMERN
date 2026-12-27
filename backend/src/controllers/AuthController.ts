import { Request, Response } from "express";
import User from "../models/User"
import { checkPassword, hashPassword } from "../routes/utils/auth";
import Token from "../models/Token";
import { generateToken } from "../routes/utils/token";
import { AuthEmail } from "../emails/AuthEmail";
import { generateJWT } from "../routes/utils/jwt";


export class AuthController{
    
   // Crear Cuenta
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
         AuthEmail.sendConfirmationEmail({
            email: user.email,
            name: user.name,
            token: token.token
         });

        
         await Promise.allSettled([user.save(), token.save()])

         res.send("Cuenta Creada, revisa tu email para confirmarlo")
      }catch(error){
         res.status(500).json({error: "Hubo un error"})
      }
   };

   // Confirmacion de cuentas
   static confirmAccount  = async (req: Request, res: Response) => {
      try{
        const { token } = req.body; // se extrae token del request
        const tokenExist = await Token.findOne({token}) // se busca id de token en BD
        
        
        if(!tokenExist){
            const error = new Error("Token no valido") // Lanza error si no existe
            return res.status(404).json({error: error.message})
        }

        const user = await User.findById(tokenExist.user) // busca el usuario con el token si es encontrado
              user.confirmed = true; // Se cambia el la propiedad confirmed a true en el USER

        await Promise.allSettled([user.save(), tokenExist.deleteOne()])  
        res.send("Cuenta confirmada correctamente")    

      }catch(error){
          res.status(500).json({error: "Hubo un error"})
      }
   }

   // Login 
   static login = async (req: Request, res: Response) => {
      try{
         
         const {email, password} = req.body;
         const user = await User.findOne({email}); // busca usuario por email

         if(!user){
            const error = new Error("Usuario no encontrado")
            return res.status(404).json({error: error.message})
         }

         if(!user.confirmed){
            // Se genera un token nuevo
            const token = new Token(); 
                  token.user = user._id;
                  token.token = generateToken();
                  await token.save();
            // enviar email
            AuthEmail.sendConfirmationEmail({
               email: user.email,
               name: user.name,
               token: token.token
            });

            const error = new Error("La cuanta no ha sido confirmada, hemos enviado un email de confirmacion")
            return res.status(401).json({error: error.message})
         }

         // Revisar Password 
         const isPasswordCorrect = await checkPassword(password, user.password);
         if(!isPasswordCorrect){
            const error = new Error("La cuanta no ha sido confirmada, hemos enviado un email de confirmacion")
            return res.status(401).json({error: error.message})
         }

         const token = generateJWT({id: user._id}) // genera el token
         res.send(token)

         console.log(user)

      }catch(error){
         res.status(500).json({error: "Hubo un error"})
      }
   }; 

   // Reenvio de Token
   static requestConfirmationCode = async (req: Request, res: Response) => {

      
      try{
         const { email } = req.body

         // Usuario Existe 
         const user = await User.findOne({email})
         if(!user){
            const error = new Error("El usuario no esta registrado")
            return res.status(404).json({error: error.message})
         }
         // Usuario confirmado
         if(user.confirmed){
            const error = new Error("El usuario ya esta confirmado")
            return res.status(403).json({error: error.message})
         }
         
         // Genera Token
         const token = new Token();
         token.token = generateToken();
         token.user = user._id
         console.log(token.user)
         // enviar email
         AuthEmail.sendConfirmationEmail({
            email: user.email,
            name: user.name,
            token: token.token
         });

        
         await Promise.allSettled([user.save(), token.save()])

         res.send("Se envio un nuevo Token a tu email")
      }catch(error){
         res.status(500).json({error: "Hubo un error"})
      }
   };

   // Reenvio de Token
   static forgotPassword = async (req: Request, res: Response) => {

      
      try{
         const { email } = req.body

         // Usuario Existe 
         const user = await User.findOne({email})
         if(!user){
            const error = new Error("El usuario no esta registrado")
            return res.status(404).json({error: error.message})
         }
         
         // Genera Token
         const token = new Token();
         token.token = generateToken();
         token.user = user._id;
         await token.save()
         console.log(token.user)
         // enviar email
         AuthEmail.sendPasswordResetToken({
            email: user.email,
            name: user.name,
            token: token.token
         });

        
         //await Promise.allSettled([user.save(), token.save()])

         res.send("Revisa tu email para instrucciones")
      }catch(error){
         res.status(500).json({error: "Hubo un error"})
      }
   };

   static validateToken = async (req: Request, res: Response) => {
      try{

        const { token } = req.body; // se extrae token del request

        const tokenExist = await Token.findOne({token}) // se busca id de token en BD
        
        if(!tokenExist){
            const error = new Error("Token no valido") // Lanza error si no existe
            return res.status(404).json({error: error.message})
        }

        res.send("Token Valido, Define tu nuevo password")    

      }catch(error){
          res.status(500).json({error: "Hubo un error"})
      }
   };

   static updatePasswordWithToken = async (req: Request, res: Response) => {
      try{

        const { token } = req.params; // se extrae token de los parametros de la URL

        const tokenExist = await Token.findOne({token}) // se busca id de token en BD
        
        if(!tokenExist){
            const error = new Error("Token no valido") // Lanza error si no existe
            return res.status(404).json({error: error.message})
        }

        const user = await User.findById(tokenExist.user); // Busca usuario por ID (Instania de User)
              user.password = await hashPassword(req.body.password) // hash al password que viene del request body

        await Promise.allSettled([user.save(), tokenExist.deleteOne()]) // Se guarda el usuario y se borra el token      

        res.send("Se cambio password correctamente")    

      }catch(error){
          res.status(500).json({error: "Hubo un error"})
      }
   };

   // User, cuando ya se inicio sesion
   static user = async (req: Request, res: Response) => {
       return res.json(req.user)
   }

}