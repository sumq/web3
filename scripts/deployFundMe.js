// 部署合约
// import ethers.js  该包可以对合约进行一定的部署
//create mian function 
//execute main function

const {ethers} = require("hardhat")

async function main(){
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

    const [firstAccount,secondAccount] = await ethers.getSigners()

    //first account
    const fundTx = await fundMe.fund({value:ethers.parseEther("0.5")})
    await fundTx.wait()
    const balanceOfContract = await ethers.provider.getBalance(fundMe.target)
    console.log('Balance of the contract is '+balanceOfContract)

    const fundTxWithSecondAccount = await fundMe.connect(secondAccount).fund({value:ethers.parseEther("0.5")})
    await fundTxWithSecondAccount.wait()
    const balanceOfContractAfterSecondFund = await ethers.provider.getBalance(fundMe.target)
    console.log('Balance of the contract is '+balanceOfContractAfterSecondFund)

    //check mapping
    const firstAccountbalanceInFundMe = await fundMe.fundersToAmount(firstAccount.address)
    const secondAccountbalanceInFundMe = await fundMe.fundersToAmount(secondAccount.address)

    console.log('first balance ' + firstAccount.address +'firstAccountbalanceInFundMe')
    console.log('second balance ' + secondAccount.address +'secondAccountbalanceInFundMe')
}


async function verifyFundMe(fundMeAddr,args) {
    await hre.run("verify:verify", {
    address: fundMeAddr,
    constructorArguments:args
    });
}

main().then().catch((error)=> {
    console.error(error)
    process.exit(1)
}) 