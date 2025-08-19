import { Request, Response } from "express";
import { CreateOrderService } from "../../services/order/CreateOrderService";

export class CreateOrderController{
    async handle(request: Request, responde: Response){
        const { item_name, id_client } = request.body
        //const { id_client } =  request
        const createOrderService = new CreateOrderService()

        const order = await createOrderService.execute({
            id_client,
            item_name
        })


        return responde.json(order)
    }



    
}