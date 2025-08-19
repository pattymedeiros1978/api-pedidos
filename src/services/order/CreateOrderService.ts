import { prisma } from "../../database/prismaClient";

interface ICreateNewOrder{
    item_name: string;
    id_client: string
}

export class CreateOrderService{
    async execute({ item_name, id_client}: ICreateNewOrder){
        const order = await prisma.pedidos.create({
            data:{
                item_name,
                id_client
            }
        })

        return order
    }
}