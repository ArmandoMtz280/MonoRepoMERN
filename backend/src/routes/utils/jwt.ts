import jwt from "jsonwebtoken"

export const generateJWT = () => {
    const data = {
        name: "Armando",
        credit_card: "1651141816561",
        password: "987654321"
    }
    const token = jwt.sign(data, process.env.JWT_SECRET, {
        expiresIn: "6m"
    })
    return token
}