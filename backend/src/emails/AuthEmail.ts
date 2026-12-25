import { transporter } from "../config/nodemailer";

interface IEmail {
    email: string,
    name: string,
    token: string
}

export class AuthEmail {

    static sendConfirmationEmail = async (user : IEmail) => {

      //const url = `${process.env.FRONTEND_URL}/auth/confirm-account`;  
      const info = await transporter.sendMail({
            from: "Uptask <from@example.com>",
            to: user.email,
            subject: "UpTask - Confirma tu cuenta",
            text: "Esta es un email de prueba",
            html: `<p>Hola: ${user.name}, has creado tu cuanta en UpTask, ya casi esta todo listo,
            solo debes confirmar tu cuenta</p>
            <p>Visita el siguiente enlace: </p>
            <a href="${process.env.FRONTEND_URL}/auth/confirm-account">Confirma tu cuenta</a>
            <p>E ingresa el siguiente codigo: <b>${user.token}</b></p>
            <p>Este Token espira en 10 minutos</p>
            <p>URL: ${process.env.FRONTEND_URL} </p>
            `
         });

         console.log("Mensaje Enviado", info.messageId)
         //console.log(`${process.env.FRONTEND_URL}/auth/confirm-account`)
    };

    static sendPasswordResetToken = async (user : IEmail) => {

      //const url = `${process.env.FRONTEND_URL}/auth/confirm-account`;  
      const info = await transporter.sendMail({
            from: "Uptask <from@example.com>",
            to: user.email,
            subject: "UpTask - Restablece tu Password",
            text: "UpTask - Restablece tu Password",
            html: `<p>Hola: ${user.name}, has solicitado restablecer tu password</p>
            <p>Visita el siguiente enlace: </p>
            <a href="${process.env.FRONTEND_URL}/auth/new-password">Restablecer Password</a>
            <p>E ingresa el siguiente codigo: <b>${user.token}</b></p>
            <p>Este Token espira en 5 minutos</p>
            <p>URL: ${process.env.FRONTEND_URL} </p>
            `
         });

         console.log("Mensaje Enviado", info.messageId)
         //console.log(`${process.env.FRONTEND_URL}/auth/confirm-account`)
    }
}