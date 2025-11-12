const {task} = require("hardhat/config")

task("interact-fundme","interact with fundme contract")
    .addParam("addr","fundme contrace address")
    .setAction(async(taskArgs,hre) =>{
        const fundMeFactory = await ethers.getContractFactory("FundMe")
        const fundMe = fundMeFactory.attach(taskArgs.addr)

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
})


module.exports = {}