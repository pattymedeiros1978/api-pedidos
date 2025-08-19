import { compare } from "bcrypt";
import { sign } from "jsonwebtoken";
import { prisma } from "../../database/prismaClient";

interface IAuthenticateClient{
    username: string;
    password: string;

}

export class AuthenticateClientUseService{
    async execute({username, password}: IAuthenticateClient){
        // Receber username , password

        //verificar se username cadastrado
        const client = await prisma.clientes.findFirst({
            where:{
                username
            }
        })

        if(!client){
            throw new Error('Username or password invalid!')
        }

        //verificar se senha e username correspondem
        const passwordMatch = await compare(password, client.password)

        if(!passwordMatch){
            throw new Error('Username or password invalid!')
        }

        //Gerar o tokem
        const token = sign({username}, process.env.JWT_SECRET_KEY, {
            subject: client.id,
            expiresIn:"1d"
        })

        return token

    }
}