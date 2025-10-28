import { Request, Response, Router } from "express";
import userController from "./controllers/userController";
import { isAuthorized } from "./authorize";
import { multerConfig } from "./config/uploader";
import produtosController from "../src/controllers/produtosController";

const routes = Router();

routes.get("/", (req: Request, res: Response) => {
  return res.json({ Message: "Api Running" });
});

routes.get("/get-users", userController.getUsers);
routes.post("/create-user", userController.createUser);
routes.put("/update-user/:id", isAuthorized, userController.updateUser);
routes.delete("/delete-user/:id", isAuthorized, userController.deleteUser);
routes.post("/login", userController.Login);

// produtos
routes.get(
  "/get-produtos",

  produtosController.getProdutos
);

// rotas

routes.get(
  "/get-one-produto/:id",

  produtosController.getOneProduct
);
routes.post(
  "/create-product/:token",
  multerConfig,
  produtosController.createProduto
);

export default routes;
