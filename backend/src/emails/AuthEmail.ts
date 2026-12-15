import { transporter } from "../config/nodemailer";

interface IEmail {
    email: string,
    name: string,
    token: string
}

export class AuthEmail {
    static sendConfirmationEmail = async (user : IEmail) => {
      const info = await transporter.sendMail({
            from: "Private Person <from@example.com>",
            to: "A Test User <to@example.com>",
            subject: "Hello from Mailtrap",
            text: "Esta es un email de prueba",
            html: `<p>Hola: ${user.name}, has creado tu cuanta en UpTask, ya casi esta todo listo,
            solo debes confirmar tu cuenta</p>
            <p>Visita el siguiente enlace: </p>
            <a href="#">Confirma tu cuenta</a>
            <p>E ingresa el siguiente codigo: <b>${user.token}</b></p>
            <p>Este Token espira en 10 minutos</p>
            `
         });

         console.log("Mensaje Enviado", info.messageId)
    }
}