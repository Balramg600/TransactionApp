import { useEffect, useState } from "react";
import http from "../services/httpServices";
import { useNavigate } from "react-router-dom";


export default function AddTransaction() {
  const [type, setType] = useState("");
  const [amount, setAmount] = useState(""); 
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newTransaction = { type, amount, description };
    try {
      await http.post("/transactions", newTransaction);
      navigate("/");
    } catch (error) {
      console.error("Error adding transaction:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
        <div>
            <label>Transaction Type</label>
                <select value={type} onChange={e=> setType(e.target.value)}>
                <option value="" disabled={true}>Select Type</option>
                <option value="credit">Credit</option>
                <option value="debit">Debit</option>
            </select>
        </div>
        <div>
            <label>Amount</label>
            <input value={amount} onChange={e => setAmount(e.target.value)} type="number" required />
        </div>
        <div>
            <label>Description: </label>
            <input value={description} onChange={e => setDescription(e.target.value) } type="text"  />
        </div>
        <div>
            <button type="submit">Save</button>
            <button type="button" onClick={() => navigate('/')}>Cancel</button>
        </div>

 
    </form>
  );
}
