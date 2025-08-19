import { prisma } from "../../database/prismaClient";

export class FindAllAvailableClientService {
  async execute() {
    const clientes = await prisma.clientes.findMany();

    return clientes;
  }
}
