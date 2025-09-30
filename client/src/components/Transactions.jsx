import { useEffect, useState } from "react";
import http from "../services/httpServices";
import { useNavigate } from "react-router-dom";


export default function TransactionManager() {
  const [tables, setTables] = useState([]);
  const navigate=useNavigate();

  const fetchTables = async () => {
    try {
      const response = await http.get("/transactions");  
      console.log("Fetched tables:", response.data);
      setTables(response.data);
    } catch (error) {
      console.error("Error fetching tables:", error);
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);
  const formatted = tables.map(item => ({
  ...item,
  date: new Date(item.date).toLocaleDateString("en-US") // → mm/dd/yyyy
}));

  return (
    <div className="p-6 max-w-4xl mx-auto font-sans">
      <h1 className="text-3xl font-bold mb-6 text-center">Transaction Manager</h1>
     <div>
        <table>
            <thead>
                <tr>
                    <th>Office Transactions </th>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th onClick={()=>navigate("/add")}>+ Add Transaction</th>
                </tr>
            </thead>
            <tbody>
                <tr></tr>
                <tr></tr>
                <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Credit</th>
                    <th>Debit</th>
                    <th>Running Balance</th>
                </tr>

                
                {formatted.map((t, index) => (
                  <tr key={t._id} className="mb-4 border p-4 rounded shadow-sm bg-white">
                    <td className="text-lg font-bold text-blue-700 mb-2">{t.date}</td>
                    <td className="text-lg font-bold text-blue-700 mb-2">{t.description}</td>
                    <td className="text-lg font-bold text-green-600 mb-2">{t.type === "credit" ? t.amount : ""}</td>
                    <td className="text-lg font-bold text-red-600 mb-2">{t.type === "debit" ? t.amount : ""}</td>  
                    <td className="text-lg font-bold text-purple-600 mb-2">{t.runningBalance}</td>
                  </tr>
                ))}
            </tbody>
        </table>
     </div>
    </div>
  );
}
