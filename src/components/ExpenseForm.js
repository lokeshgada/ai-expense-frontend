import { useState } from "react";
import { addExpense } from "../services/expenseService";

function ExpenseForm({ onExpenseAdded }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const expense = {
      title,
      amount: Number(amount),
      category,
      date: new Date().toISOString().split("T")[0],
    };

    try {
      await addExpense(expense);
      setTitle("");
      setAmount("");
      setCategory("");
      onExpenseAdded();
    } catch (error) {
      console.error("Error saving expense", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ marginTop: 0, marginBottom: "16px" }}>Add Expense</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr auto",
          gap: "12px",
        }}
      >
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db" }}
        />

        <input
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db" }}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db" }}
        />

        <button
          type="submit"
          style={{
            padding: "12px 18px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>
    </form>
  );
}

export default ExpenseForm;