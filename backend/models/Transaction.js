import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  date:{type: Date, default: Date.now},
  type: { type: String, enum:["credit", "debit"], required: true },
  amount: { type: Number, required: true },
  description: { type: String },
  runningBalance: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Transaction', transactionSchema);