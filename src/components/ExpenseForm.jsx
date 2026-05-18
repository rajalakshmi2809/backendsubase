import { useState } from "react";
import { validateExpense } from "../utils/validation";
import { addExpense } from "../services/expenseService";

const ExpenseForm = () => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setErrorMsg("");

    // 1. Validation
    const isValid = validateExpense(amount, description);
    if (!isValid) {
      setErrorMsg("Please enter a valid amount and description.");
      return;
    }

    // 2. Service Call
    const { error } = await addExpense({
      amount: parseFloat(amount),
      description: description,
      expense_date: date || new Date().toISOString().split('T')[0] // Use today if empty
    });

    if (error) {
      setErrorMsg("Failed to add expense to database.");
      console.error(error);
      return;
    }

    alert("Expense added successfully!");
    
    // Clear the form
    setAmount("");
    setDescription("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
      {errorMsg && (
        <div className="bg-red-100 text-red-700 p-2 rounded text-sm">
          {errorMsg}
        </div>
      )}
      
      {/* Amount Input */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Amount
        </label>
        <input
          type="number"
          placeholder="Enter amount (e.g., 500)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      {/* Description Input */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Description
        </label>
        <input
          type="text"
          placeholder="What was this expense for?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      {/* Date Input */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      {/* Submit Button */}
      <button 
        type="submit" 
        className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded mt-2 transition-colors"
      >
        Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;