import { Request, Response } from "express";
import { FindAllAvailableOrdersService } from "../../services/order/FindAllAvailableOrdersService";


export class FindAllAvailableOrdersController{
    async handle(request: Request, response: Response ){
        const findAllAvailableUseCase = new FindAllAvailableOrdersService()

        const deliveries = await findAllAvailableUseCase.execute()

        return response.json(deliveries)
    }
}