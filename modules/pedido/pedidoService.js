import prisma from "../../lib/prisma.js";

export async function criarPedido(numeroPedido, valorTotal, dataCriacao, itens) {
  const pedido = await prisma.pedido.create({
    data: {
      numeroPedido,
      valorTotal,
      dataCriacao: dataCriacao ? new Date(dataCriacao) : new Date(),
      itens: itens || []
    }
  });

  return pedido;
}

export async function listarPedidos() {
  return await prisma.pedido.findMany();
}

export async function buscarPedido(numeroPedido) {
  return await prisma.pedido.findUnique({
    where: { numeroPedido }
  });
}

export async function deletarPedido(numeroPedido) {
  return await prisma.pedido.delete({
    where: { numeroPedido }
  });
}