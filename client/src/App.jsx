import React from "react";
import TransactionManager from "./components/Transactions";
import AddTransaction from "./components/AddTransactions";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  return (
        <>
        <Router>  
          <Routes>
            <Route path="/" element={<TransactionManager />} />
            <Route path="/add" element={<AddTransaction />} />
          </Routes>
        </Router>

    </>
  );
}

export default App;
