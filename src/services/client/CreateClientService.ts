import { hash} from 'bcrypt'
import { prisma } from '../../database/prismaClient';


interface ICreateClient{
    username: string;
    password: string
}

export class CreateClientService{

    async execute({password, username}: ICreateClient){
        // Validar se o usuário existe
        const clientExist = await prisma.clientes.findFirst({
            where:{
                username:{
                    equals: username,
                    
                }
            }
        })

        if(clientExist){
            throw new Error("Client already exists")
        }

        //Criptografar a senha
        const hashPassword = await hash(password, 10)

        //Salvar o client
        const client = await prisma.clientes.create({
            data:{
                username,
                password: hashPassword
            }
        })

        return client
    }
}