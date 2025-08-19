import { prisma } from "../../database/prismaClient";

interface IUpdateEndDate{
    id: string;
    id_client: string
}

export class UpdateEndDateService{
    async execute({id, id_client}:IUpdateEndDate){

        const result = await prisma.pedidos.updateMany({
            where:{
                id: id,
                id_client: id_client
            },
            data: {
                end_at: new Date()
            }
        })

        return result

    }
}