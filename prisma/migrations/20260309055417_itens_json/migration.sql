/*
  Warnings:

  - You are about to drop the `Item` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Item" DROP CONSTRAINT "Item_pedidoId_fkey";

-- AlterTable
ALTER TABLE "Pedido" ADD COLUMN     "itens" JSONB NOT NULL DEFAULT '[]';

-- DropTable
DROP TABLE "Item";
