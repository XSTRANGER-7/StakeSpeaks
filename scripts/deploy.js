const hre = require("hardhat");

async function main() {
  // USDC address on Polygon mainnet
  const USDC_ADDRESS = "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174";
  
  // For testing on Mumbai, use a different address or deploy a mock USDC
  const usdcAddress = hre.network.name === "mumbai" 
    ? "0xdA5289fCAAF71d52a80A254da614a192b693e977" // USDC on Mumbai
    : USDC_ADDRESS;

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const treasury = deployer.address; // Use deployer as initial treasury

  const SessionManager = await hre.ethers.getContractFactory("SessionManager");
  const sessionManager = await SessionManager.deploy(usdcAddress, treasury);

  await sessionManager.deployed();

  console.log("SessionManager deployed to:", sessionManager.address);
  console.log("USDC address:", usdcAddress);
  console.log("Treasury address:", treasury);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });