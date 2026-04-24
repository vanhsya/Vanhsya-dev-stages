import { ethers } from 'hardhat'

async function main() {
  const name = process.env.TOKEN_NAME || 'Vanhsya Token'
  const symbol = process.env.TOKEN_SYMBOL || 'VINO'
  const initialSupply = BigInt(process.env.TOKEN_SUPPLY || '1000000000000000000000000')

  const Token = await ethers.getContractFactory('VanhsyaToken')
  const token = await Token.deploy(name, symbol, initialSupply)
  await token.waitForDeployment()

  // eslint-disable-next-line no-console
  console.log('Token deployed:', await token.getAddress())
}

main().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error)
  process.exitCode = 1
})