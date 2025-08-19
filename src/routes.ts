import { Router } from "express";
import { CreateClientController } from "./controllers/client/CreateClientController";
import { CreateOrderController } from "./controllers/order/CreateOrderController";
import { AuthenticateClientController } from "./controllers/account/AuthenticateClientController";
import { AuthenticateClient } from "./middlewares/authenticateClient";
import { FindAllAvailableOrdersController } from "./controllers/order/FindAllAvailableOrdersController";
import { UpdateEndDateController } from "./controllers/order/UpdateEndDateController";
import { FindAllAvailableClientsController } from "./controllers/client/FindAllAvailableClientsController";

const routes = Router();

routes.post("/client/authenticate", new AuthenticateClientController().handle);

routes.post("/client", new CreateClientController().handle);

routes.get("/client/available", new FindAllAvailableClientsController().handle);

routes.post("/order", new CreateOrderController().handle);

routes.get("/order/available", new FindAllAvailableOrdersController().handle);

routes.put(
  "/order/updateEndDate/:id",
  AuthenticateClient,
  new UpdateEndDateController().handle
);

export { routes };
