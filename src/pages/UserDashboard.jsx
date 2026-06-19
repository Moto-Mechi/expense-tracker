import Header from "../components/Header";
import Balance from "../components/Balance";
import Summary from "../components/Summary";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { useNavigate } from "react-router-dom";


function UserDashboard() {

    const navigate = useNavigate();

    return (

        <div className="container">

            <div className="tracker-card">


                {/* BACK BUTTON */}

                <button

                    style={{
                        display: "block",
                        marginBottom: "25px",
                        padding: "12px 22px",
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "12px",
                        fontSize: "15px",
                        fontWeight: "700",
                        cursor: "pointer",
                        boxShadow: "0 8px 20px rgba(37,99,235,.3)"
                    }}

                    onClick={() => navigate("/analytics")}

                >

                    ← Back

                </button>



                <Header />



                <Balance balance={summary.balance} />



                <Summary

                    income={summary.totalIncome}

                    expense={summary.totalExpense}

                />



                <TransactionForm />
                
                <TransactionList />



            </div>

        </div>

    )

}


export default UserDashboard;