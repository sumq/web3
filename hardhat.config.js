require("@nomicfoundation/hardhat-toolbox");
//require("@chainlink/env.enc").config()
require("@chainlink/env-enc").config()
require("./tasks")



const SEPOLIA_URL = process.env.SEPOLIA_URL
const PRIVATE_KEY = process.env.PRIVATE_KEY
const PRIVATE_KEY_1 = process.env.PRIVATE_KEY_1
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY
/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  //defaultNetwork: "hardhat",
  networks:{
    sepolia:{
      //url:"https://eth-sepolia.g.alchemy.com/v2/AVirndRwy00Xes1CLDCE3",
      //accounts:["7fa04d53086f5cd91127fa26f70c2b1986d202a2bdbb9cc59ce22323ff51f338"] 
      url: SEPOLIA_URL,
      accounts:[PRIVATE_KEY,PRIVATE_KEY_1]  //0xd93CB4A9cBe050b662BAD668D5f7b29B35932F2D
    }
  },
  // etherscan:{
  //   apiKey: {
  //     sepolia:ETHERSCAN_API_KEY
  //   }
  // }

};
