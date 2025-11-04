import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useBudget } from '../context/BudgetContext';

export default function BudgetTracker() {
  const { balance, expenses, addExpense, addBalance } = useBudget();
  const [amount, setAmount] = useState('');
  const [expense, setExpense] = useState('');
  const [description, setDescription] = useState('');

  const handleAddBalance = () => {
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) return Alert.alert('Invalid', 'Enter valid amount');
    addBalance(val);
    setAmount('');
  };

  const handleAddExpense = () => {
    const val = parseFloat(expense);
    if (isNaN(val) || val <= 0 || !description.trim()) {
      return Alert.alert('Invalid', 'Enter description and valid amount');
    }
    addExpense(description, val);
    setExpense('');
    setDescription('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.centerBox}>
        <Text style={styles.balanceText}>₱{balance.toFixed(2)}</Text>
        <Text style={styles.subText}>Current Balance</Text>

        <Text style={styles.label}>Add Balance</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter amount"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <TouchableOpacity style={[styles.button, { backgroundColor: '#27ae60' }]} onPress={handleAddBalance}>
            <Text style={styles.buttonText}>Add</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Expense Description</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter description (e.g. Food, Transport)"
            value={description}
            onChangeText={setDescription}
          />
        </View>

        <Text style={styles.label}>Add Expense</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter expense amount"
            keyboardType="numeric"
            value={expense}
            onChangeText={setExpense}
          />
          <TouchableOpacity style={[styles.button, { backgroundColor: '#e74c3c' }]} onPress={handleAddExpense}>
            <Text style={styles.buttonText}>Spend</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.historyTitle}>Expense History</Text>
      <ScrollView style={styles.historyContainer}>
        {expenses.length === 0 ? (
          <Text style={styles.noHistory}>No expenses recorded yet.</Text>
        ) : (
          expenses.map((item, index) => (
            <View key={index} style={styles.historyItem}>
              <Text style={styles.historyDesc}>{item.description}</Text>
              <Text style={styles.historyAmount}>-₱{parseFloat(item.amount).toFixed(2)}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  centerBox: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },
  balanceText: { fontSize: 30, fontWeight: 'bold', color: '#27ae60' },
  subText: { fontSize: 14, color: '#6c757d', marginBottom: 10 },
  label: { alignSelf: 'flex-start', marginTop: 10, fontWeight: 'bold', color: '#6c757d' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 6 },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 8, padding: 10, borderWidth: 1, borderColor: '#ccc', marginRight: 10 },
  button: { paddingVertical: 10, paddingHorizontal: 15, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  historyTitle: { marginTop: 20, fontSize: 18, fontWeight: 'bold', color: '#6c757d' },
  historyContainer: { marginTop: 10, maxHeight: 200 },
  noHistory: { textAlign: 'center', color: '#aaa', fontStyle: 'italic' },
  historyItem: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#f1f1f1', padding: 10, borderRadius: 8, marginVertical: 4 },
  historyDesc: { color: '#333' },
  historyAmount: { color: '#e74c3c', fontWeight: 'bold' },
});
