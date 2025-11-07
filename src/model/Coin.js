//name,symbol,price,marcketcap,circulatingSupply


import mongoose  from "mongoose";


const coinSchema=new mongoose.Schema({
    symbol:{
  type:String,
  required:true,
  unique:true
    },
    name:{
        type:String
    },
    price:{
        type:Number
    },
    marketCap:{
        type:String
    },
    circulatingSupply:{
        type:String
    }

})

const Coin=mongoose.model("Coin",coinSchema);
export default Coin;