import { Request, Response } from "express";
import { FindAllAvailableClientService } from "../../services/client/FindAllAvailableClientService";

export class FindAllAvailableClientsController {
  async handle(request: Request, response: Response) {
    const findAllAvailableUseCase = new FindAllAvailableClientService();

    const clients = await findAllAvailableUseCase.execute();

    return response.json(clients);
  }
}
