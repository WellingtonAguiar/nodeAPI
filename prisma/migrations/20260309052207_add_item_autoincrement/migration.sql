-- CreateTable
CREATE TABLE "Item" (
    "idItem" INTEGER NOT NULL,
    "quantidadeItem" INTEGER NOT NULL,
    "valorItem" DOUBLE PRECISION NOT NULL,
    "pedidoId" TEXT NOT NULL,

    CONSTRAINT "Item_pkey" PRIMARY KEY ("idItem")
);

-- AddForeignKey
ALTER TABLE "Item" ADD CONSTRAINT "Item_pedidoId_fkey" FOREIGN KEY ("pedidoId") REFERENCES "Pedido"("numeroPedido") ON DELETE RESTRICT ON UPDATE CASCADE;
