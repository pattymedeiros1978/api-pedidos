import { Request, Response } from "express";
import { CreateClientService } from "../../services/client/CreateClientService";

export class CreateClientController{
    async handle(request: Request, response: Response){

        const { username, password} =  request.body

        const createClientUseCase = new CreateClientService()
        const result = await createClientUseCase.execute({
            username,
            password
        })

        return response.json(result)
    }
}