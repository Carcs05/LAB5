import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../../supabase';

const BudgetContext = createContext();

export const BudgetProvider = ({ children }) => {
  const [balance, setBalance] = useState(0);
  const [expenses, setExpenses] = useState([]);

 
  const fetchData = async () => {
    try {
      const { data: balanceData, error: balanceError } = await supabase
        .from('balance')
        .select('amount')
        .eq('id', 1)
        .maybeSingle();

      if (balanceError) console.error('Balance fetch error:', balanceError);

      if (!balanceData) {
        const { error: insertError } = await supabase
          .from('balance')
          .insert([{ id: 1, amount: 0 }]);
        if (insertError) console.error('Insert balance error:', insertError);
        setBalance(0);
      } else {
        setBalance(balanceData.amount);
      }

      // 🔹 Load expenses
      const { data: expensesData, error: expensesError } = await supabase
        .from('expenses')
        .select('*')
        .order('created_at', { ascending: false });

      if (expensesError) console.error('Expenses fetch error:', expensesError);
      if (expensesData) setExpenses(expensesData);
    } catch (err) {
      console.error('Error fetching data:', err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addExpense = async (description, amount) => {
    if (amount <= 0 || amount > balance) {
      alert('Invalid or insufficient balance');
      return;
    }

    try {
      const { data: newExpense, error: expenseError } = await supabase
        .from('expenses')
        .insert([{ description, amount }])
        .select()
        .single();

      if (expenseError) throw expenseError;

      const newBalance = balance - amount;

      const { error: balanceError } = await supabase
        .from('balance')
        .update({ amount: newBalance })
        .eq('id', 1);

      if (balanceError) throw balanceError;

      setBalance(newBalance);
      setExpenses([newExpense, ...expenses]);

    } catch (error) {
      console.error('Error adding expense:', error.message);
      alert('Error adding expense: ' + error.message);
    }
  };

  const addBalance = async (amount) => {
    if (amount <= 0) {
      alert('Enter a valid amount');
      return;
    }

    try {
      const newBalance = balance + amount;

      const { error } = await supabase
        .from('balance')
        .update({ amount: newBalance })
        .eq('id', 1);

      if (error) throw error;

      setBalance(newBalance);
    } catch (error) {
      console.error('Error adding balance:', error.message);
      alert('Error adding balance: ' + error.message);
    }
  };

  return (
    <BudgetContext.Provider value={{ balance, expenses, addExpense, addBalance }}>
      {children}
    </BudgetContext.Provider>
  );
};

export const useBudget = () => useContext(BudgetContext);
