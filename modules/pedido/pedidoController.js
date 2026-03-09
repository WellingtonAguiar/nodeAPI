import express from "express";
import { criarPedido, listarPedidos, buscarPedido, deletarPedido } from "./pedidoService.js";

const router = express.Router();

router.post("/order", async (req, res) => {
  const { numeroPedido, valorTotal, dataCriacao, itens } = req.body;

  const pedido = await criarPedido(numeroPedido, valorTotal, dataCriacao, itens);

  res.status(201).json(pedido);
});

router.get("/order", async (req, res) => {
  const pedidos = await listarPedidos();
  res.json(pedidos);
});

router.get("/order/:numeroPedido", async (req, res) => {
  const { numeroPedido } = req.params;

  const pedido = await buscarPedido(numeroPedido);

  if (!pedido) {
    return res.status(404).json({ erro: "Pedido não encontrado" });
  }

  res.json(pedido);
});

router.delete("/order/:numeroPedido", async (req, res) =>{
  try{
    const {numeroPedido } = req.params;
    const pedidoExiste = await buscarPedido(numeroPedido);

    if(!pedidoExiste){
      return res.status(404).json({erro:"Pedido não encontrado"});
    }
    await deletarPedido(numeroPedido);
    res.json({mensagem:"Pedido deletado com sucesso"});
  } catch (error){
    console.error(error);
    res.status(500).json({erro:"Erro ao deletar pedido"});
  }
});

export default router;