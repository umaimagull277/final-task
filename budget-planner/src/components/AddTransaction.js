import React, { useState } from "react";

const AddTransaction = ({ addTransaction }) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income"); // New feature: select Income/Expense

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    const signedAmount = type === "expense" ? -Math.abs(amount) : +amount;

    addTransaction({
      id: Math.floor(Math.random() * 100000),
      text,
      amount: signedAmount,
    });

    setText("");
    setAmount("");
  };

  return (
    <div className="add-transaction">
      <h3>Add New Transaction</h3>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Description..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddTransaction;
