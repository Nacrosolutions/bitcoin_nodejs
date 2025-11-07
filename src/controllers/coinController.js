import express from 'express';

import {body,validationResult} from 'express-validator'
import Coin from '../model/Coin.js';
const app=express();

app.use(express.json());



export const createCoin = async (req, res) => {
  try {
    const {symbol,price,marketCap,circulatingSupply}=req.body;
 
    const newCoin=await Coin.create({
        symbol,
        price,
        marketCap,
        circulatingSupply
    })
       res.status(201).json({
      success: true,
      message: "Coin created successfully.",
      data: newCoin,
    });

  } catch (error) {
    console.error("Error creating coin:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while creating coin.",
      error: error.message,
    });
  }
};

export const getCoins=async (req,res)=>{

    try {
        const getAllCoins=await Coin.find();

        if (getAllCoins.length ===0){
            res.status(404).json({
                "message":"No coins to be found !",
                
            })
        }
        
        else {
            res.status(200).json({
"message":"DATA FETCHED SUCCESSFULLY",
data:getAllCoins
            })

        }

        
    }
    catch(err){
            console.error("Error fetching coins:", err.message);
res.status(500).json({
    "message":"Something went wrong!!"
})
    }
}


export const getCoinById=async (req,res)=>{
const id=req.params.id;
    try {
const coinByOne=await Coin.findById(id);
       if (coinByOne.length ===0){
            res.status(404).json({
                "message":"No coin to be found !",
                
            })
        }
        else {
                res.status(200).json({
      data: coinByOne,
    });
        }
    }
    catch(err){
            console.error("Error fetching coins:", err.message);
res.status(500).json({
    "message":"Something went wrong!!"
})
    }
}