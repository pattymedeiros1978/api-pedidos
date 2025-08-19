import { prisma } from "../../database/prismaClient"


export class FindAllAvailableOrdersService{
    async execute(){
        const orders = await prisma.pedidos.findMany({
            where:{
                end_at: null
            }
        })

        return orders
    }
}