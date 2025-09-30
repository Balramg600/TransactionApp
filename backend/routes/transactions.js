import express from 'express';
const router = express.Router();
// const Transaction = require('../models/Transaction');
import Transaction from '../models/Transaction.js';


router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: 1, createdAt: 1 }).lean();
    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { type, amount, description } = req.body;
    console.log("req.body:",req.body);
    if(!type || !["credit", "debit"].includes(type) || !amount) {
      return res.status(400).json({ error: 'Invalid transaction data' });
    }
    if(! amount || amount<=0){
        return res.status(400).json({ error: 'Amount should be a positive number' });
    }
    // if(description || description.trim()===""){
    //     return res.status(400).json({ error: 'Description should not be empty' });  }
    const lastTxn= await Transaction.findOne().sort({date:-1});
    let prevBalance= lastTxn ? lastTxn.runningBalance : 0;
    let newBalance= type==="credit" ? prevBalance + Number(amount) : prevBalance - Number(amount);
    
    const newTransaction = new Transaction({ type, amount, description, runningBalance: newBalance });
    await newTransaction.save();
    res.status(201).json(newTransaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;