import 'dotenv/config'
import prisma from './lib/prisma.js'

async function main() {
  const result = await prisma.$queryRaw`SELECT 1`
  console.log('Conexão OK:', result)
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })