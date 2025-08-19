import { Request, Response } from "express";
import { UpdateEndDateService } from "../../services/order/UpdateEndDateService";

export class UpdateEndDateController{
    async handle(request: Request, response: Response){
        const { id_client} = request;
        const { id: id} = request.params

        const updateEndDateService = new UpdateEndDateService()

        const order = await updateEndDateService.execute({
            id_client,
            id
        })

        return response.json(order)

    }
}