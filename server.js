import "dotenv/config"
import express from "express";
import pedidoController from "./modules/pedido/pedidoController.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("", pedidoController);

app.listen(3000, () => {
  console.log("Rodando");
});