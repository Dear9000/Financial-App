import { useState } from "react";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const ADMIN_USER = "admin";
  const ADMIN_PASS = "1234";

  const login = () => {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      setLoggedIn(true);
    } else {
      alert("Wrong credentials");
    }
  };

  const now = () => new Date().toLocaleString();

  const reset = () => {
    setAmount("");
    setNote("");
    setEditIndex(null);
  };

  const addIncome = () => {
    const value = parseFloat(amount) || 0;
    if (value <= 0) return;

    setBalance(balance + value);

    setTransactions([
      ...transactions,
      { type: "Income", value, note, date: now() }
    ]);

    reset();
  };

  const addExpense = () => {
    const value = parseFloat(amount) || 0;
    if (value <= 0) return;

    setBalance(balance - value);

    setTransactions([
      ...transactions,
      { type: "Expense", value, note, date: now() }
    ]);

    reset();
  };

  // ❌ DELETE
  const deleteItem = (index) => {
    const item = transactions[index];

    if (item.type === "Income") {
      setBalance(balance - item.value);
    } else {
      setBalance(balance + item.value);
    }

    setTransactions(transactions.filter((_, i) => i !== index));
  };

  // ✏️ EDIT
  const editItem = (index) => {
    const item = transactions[index];
    setAmount(item.value);
    setNote(item.note);
    setEditIndex(index);
  };

  // 🔄 UPDATE
  const updateItem = () => {
    const value = parseFloat(amount) || 0;
    if (value <= 0) return;

    const updated = [...transactions];
    const old = updated[editIndex];

    // balance fix
    if (old.type === "Income") {
      setBalance(balance - old.value + value);
    } else {
      setBalance(balance + old.value - value);
    }

    updated[editIndex] = {
      ...old,
      value,
      note,
      date: now() + " (updated)"
    };

    setTransactions(updated);
    reset();
  };

  if (!loggedIn) {
    return (
      <div style={styles.loginBox}>
        <h2>🔐 Admin Login</h2>

        <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
        <br /><br />

        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <br /><br />

        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>💰 Balance: {balance} RWF</h2>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <br /><br />

      {editIndex === null ? (
        <>
          <button onClick={addIncome}>➕ Income</button>
          <button onClick={addExpense} style={{ marginLeft: 10 }}>
            ➖ Expense
          </button>
        </>
      ) : (
        <button onClick={updateItem}>✏️ Update</button>
      )}

      <h3>📜 Transactions</h3>

      {transactions.map((t, i) => (
        <div key={i} style={styles.card}>
          <b>{t.type}</b> - {t.value} RWF <br />
          📝 {t.note} <br />
          📅 {t.date} <br />

          <button onClick={() => editItem(i)}>Edit</button>
          <button onClick={() => deleteItem(i)} style={{ marginLeft: 5 }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  loginBox: {
    padding: 40,
    textAlign: "center",
    marginTop: 100,
    border: "2px solid #333",
    borderRadius: 10,
    width: 300,
    margin: "auto",
    background: "#f5f5f5"
  },

  container: {
    padding: 20,
    fontFamily: "Arial",
    minHeight: "100vh",
    background: "linear-gradient(to right, #e0eafc, #cfdef3)"
  },

  card: {
    border: "1px solid #ccc",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    background: "white"
  }
};