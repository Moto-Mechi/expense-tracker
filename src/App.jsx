import "./App.css";
import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Header from "./components/Header";
import Balance from "./components/Balance";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import StatsCard from "./components/StatsCard";
import ExpenseChart from "./components/ExpenseChart";
import AdminUserView from "./pages/AdminUserView";

import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserAnalytics from "./pages/UserAnalytics";
// import SideNavButton from "./components/SideNavButton";

import axios from "axios";

function App() {


  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );


  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Food");
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );


  const [editingId, setEditingId] = useState(null);



  const [summary, setSummary] = useState({

    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    totalTransactions: 0

  });



  const [transactions, setTransactions] = useState([]);



  const token = localStorage.getItem("token");


  const logout = () => {
    localStorage.clear();
    setUser(null);
    //  window.location.href = "/";
    navigate("/");

  };


  useEffect(() => {


    if (user) {

      fetchExpenses();
      fetchSummary();

    }


  }, [user]);






  const fetchExpenses = async () => {


    try {


      const res = await axios.get(

        "http://localhost:5000/api/expenses/my",

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );


      setTransactions(res.data);



    } catch (err) {

      console.log(err);

    }


  };






  const fetchSummary = async () => {


    try {


      const res = await axios.get(

        "http://localhost:5000/api/expenses/summary",

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );


      setSummary(res.data);



    } catch (err) {

      console.log(err);

    }


  };








  const addTransaction = async () => {

    try {

      if (editingId) {

        await axios.put(

          `http://localhost:5000/api/expenses/${editingId}`,

          {
            title,
            amount: Number(amount),
            category,
            type,
            date
          },

          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }

        );

        alert("Expense Updated");

      } else {

        await axios.post(

          "http://localhost:5000/api/expenses",

          {
            title,
            amount: Number(amount),
            category,
            type,
            date
          },

          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }

        );

        alert("Expense Added");

      }

      fetchExpenses();
      fetchSummary();

      setTitle("");
      setAmount("");
      setCategory("Food");
      setType("income");
      setEditingId(null);

    } catch (err) {

      console.log(err);

    }

  };

  const deleteTransaction = async (id) => {


    await axios.delete(

      `http://localhost:5000/api/expenses/${id}`,

      {

        headers: {
          Authorization: `Bearer ${token}`
        }

      }

    );


    fetchExpenses();

    fetchSummary();


  };





  const filteredTransactions = transactions.filter(

    (t) =>

      t.title
        .toLowerCase()
        .includes(search.toLowerCase())

  );

  const handleEdit = (transaction) => {

    setEditingId(transaction._id);

    setTitle(transaction.title);

    setAmount(transaction.amount);

    setCategory(transaction.category);

    setType(transaction.type);

    if (transaction.date) {
      setDate(
        transaction.date.split("T")[0]
      );
    }

  };






  return (
    <>

      <Routes>

        <Route

          path="/admin/user/:id"

          element={

            user ?

              <AdminUserView />

              :

              <Login setUser={setUser} />

          }

        />

        <Route
          path="/"
          element={
            !user ? (
              <Login setUser={setUser} />
            ) : user.role === "admin" ? (
              <AdminDashboard logout={logout} />
            ) : (
              <UserAnalytics />
            )
          }
        />

        <Route
          path="/analytics"
          element={
            user ? <UserAnalytics /> : <Login setUser={setUser} />
          }
        />

        <Route
          path="/register"
          element={<Register setUser={setUser} />}
        />

        <Route
          path="/dashboard"
          element={
            user ? (
              <div className="dashboard-page">
                <div className="tracker-card">
                  <button
                    className="analytics-back"
                    onClick={() => navigate("/analytics")}
                  >
                    ← Back
                  </button>


                  <Header logout={logout} />

                  <Balance balance={summary.balance} />

                  <Summary income={summary.totalIncome} expense={summary.totalExpense} />
                  <StatsCard total={summary.totalTransactions} />

                  <ExpenseChart
                    income={summary.totalIncome}
                    expense={summary.totalExpense}
                  />

                  <TransactionForm
                    title={title}
                    setTitle={setTitle}
                    amount={amount}
                    setAmount={setAmount}
                    type={type}
                    setType={setType}
                    category={category}
                    setCategory={setCategory}
                    date={date}
                    setDate={setDate}
                    editingId={editingId}
                    addTransaction={addTransaction}
                  />

                  <div className="search-box">
                    <span>🔍</span>
                    <input
                      placeholder="Search transactions..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>

                  <TransactionList
                    transactions={filteredTransactions}
                    deleteTransaction={deleteTransaction}
                    onEdit={handleEdit}
                  />

                </div>
              </div>
            ) : (
              <Login setUser={setUser} />
            )
          }
        />

      </Routes>
    </>
  );


}

export default App;