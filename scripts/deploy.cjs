const hre = require("hardhat");

async function main() {
  // Contract ka exact name
  const CrowdFunding = await hre.ethers.getContractFactory("CrowdFunding");

  // Deploy contract
  const crowdfunding = await CrowdFunding.deploy(); 

  // Wait for deployment transaction to be mined
  await crowdfunding.waitForDeployment?.(); // viem compatible way
  // agar viem version me ye kaam na kare, use transaction receipt:
  // const tx = await crowdfunding.deployTransaction.wait();

  console.log("CrowdFunding deployed to:", await crowdfunding.getAddress?.() || crowdfunding.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});