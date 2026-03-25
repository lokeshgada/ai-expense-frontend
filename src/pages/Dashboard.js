import React, { useEffect, useMemo, useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import {
  deleteExpense,
  generateAiSummary,
  getAllExpenses,
} from "../services/expenseService";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const fetchExpenses = async () => {
    try {
      setErrorMessage("");
      const data = await getAllExpenses();
      setExpenses(data);
    } catch (error) {
      console.error("Error fetching expenses", error);
      setErrorMessage("Unable to load expenses. Please try again.");
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      fetchExpenses();
    } catch (error) {
      console.error("Error deleting expense", error);
      setErrorMessage("Unable to delete expense.");
    }
  };

  const handleGenerateSummary = async (id) => {
    try {
      setLoadingId(id);
      await generateAiSummary(id);
      await fetchExpenses();
    } catch (error) {
      console.error("Error generating AI summary", error);
      setErrorMessage("Unable to generate AI summary.");
    } finally {
      setLoadingId(null);
    }
  };

  const totalAmount = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + Number(exp.amount || 0), 0);
  }, [expenses]);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f7f8fa",
        padding: "32px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "24px" }}>
          AI Expense Dashboard
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "14px", color: "#6b7280" }}>Total Expenses</div>
            <div style={{ fontSize: "28px", fontWeight: "bold", marginTop: "8px" }}>
              {expenses.length}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: "14px", color: "#6b7280" }}>Total Amount</div>
            <div style={{ fontSize: "28px", fontWeight: "bold", marginTop: "8px" }}>
              ${totalAmount}
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            marginBottom: "24px",
          }}
        >
          <ExpenseForm onExpenseAdded={fetchExpenses} />
        </div>

        {pageLoading && <p>Loading expenses...</p>}
        {errorMessage && (
          <p style={{ color: "red", marginBottom: "16px" }}>{errorMessage}</p>
        )}

        <div style={{ display: "grid", gap: "16px" }}>
          {expenses.map((exp) => (
            <div
              key={exp.id}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "16px",
                padding: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: "12px" }}>{exp.title}</h3>
              <p><strong>Amount:</strong> {exp.amount}</p>
              <p><strong>Category:</strong> {exp.category}</p>
              <p><strong>AI Summary:</strong> {exp.aiSummary || "Not generated"}</p>

              <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
                <button
                  onClick={() => handleGenerateSummary(exp.id)}
                  disabled={loadingId === exp.id}
                  style={{
                    padding: "10px 14px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  {loadingId === exp.id ? "Generating..." : "Generate AI Summary"}
                </button>

                <button
                  onClick={() => handleDelete(exp.id)}
                  style={{
                    padding: "10px 14px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
