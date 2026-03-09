-- CreateTable
CREATE TABLE "Pedido" (
    "numeroPedido" TEXT NOT NULL,
    "valorTotal" DOUBLE PRECISION NOT NULL,
    "dataCriacao" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pedido_pkey" PRIMARY KEY ("numeroPedido")
);
