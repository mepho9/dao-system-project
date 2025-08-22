import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";

const func: DeployFunction = async (hre: HardhatRuntimeEnvironment) => {
  const { deployments, getNamedAccounts } = hre;
  const { deploy, log } = deployments;
  const { deployer } = await getNamedAccounts();

  const boxSafe = await deploy("BoxSafe", {
    from: deployer,
    contract: "Box",         
    args: [],                
    log: true,
    waitConfirmations: 1,
  });
  log(`BoxSafe deployed at: ${boxSafe.address}`);

  const SAFE_ADDRESS = process.env.SAFE_ADDRESS as string;
  if (!SAFE_ADDRESS) throw new Error("SAFE_ADDRESS missing in .env");

  const box = await hre.ethers.getContractAt("Box", boxSafe.address);
  const tx = await box.transferOwnership(SAFE_ADDRESS);
  await tx.wait(1);
  log(`Ownership of BoxSafe transferred to ${SAFE_ADDRESS}`);
};

export default func;
func.tags = ["BoxSafe"];
