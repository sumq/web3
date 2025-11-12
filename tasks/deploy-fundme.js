const {task} = require("hardhat/config")

task("deploy-fundme","deploy with fundme contract").setAction(async(taskArgs,hre) =>{
    // create factory
    const fundMeFactory = await ethers.getContractFactory("FundMe")
    console.log('constract deploying')
    //通过factoty部署合约
    const fundMe = await fundMeFactory.deploy(3000)
    await fundMe.waitForDeployment()
    console.log('constract has been deployed successfually ' + fundMe.target)
    // await fundMe.deploymentTransaction().wait(5)
    // console.log('constract wait 5 block')
    // await verifyFundMe(fundMe.target,[10])
})

async function verifyFundMe(fundMeAddr,args) {
    await hre.run("verify:verify", {
    address: fundMeAddr,
    constructorArguments:args
    });
}

module.exports = {}