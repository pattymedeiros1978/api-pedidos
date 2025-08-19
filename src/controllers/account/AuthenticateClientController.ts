import { Request, Response } from "express";
import { AuthenticateClientUseService } from "../../services/account/AuthenticateClientService";

export class AuthenticateClientController{
    async handle(request: Request, response: Response){

        const { username, password} =  request.body

        const authenticateClientUseCase = new AuthenticateClientUseService()
        const result = await authenticateClientUseCase.execute({
            username,
            password
        })

        return response.json(result)
    }
}