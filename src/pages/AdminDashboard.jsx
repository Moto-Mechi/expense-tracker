import { useEffect, useState } from "react";
import axios from "axios";
import ExpenseCharts from "../components/ExpenseCharts";
import { useNavigate } from "react-router-dom";
import { FaUsers, FaMoneyBillWave, FaChartLine, FaTrash, FaEye } from "react-icons/fa";

function AdminDashboard() {

  const [editingUser, setEditingUser] = useState(null);

  const [expenses, setExpenses] = useState([]);

  const [userStats, setUserStats] = useState([]);

  const [users, setUsers] = useState([]);

  const [selectedUser, setSelectedUser] = useState("");

  const [userSearch, setUserSearch] = useState("");

  const [transactionSearch, setTransactionSearch] = useState("");

  const [monthly, setMonthly] = useState([]);

  const [yearly, setYearly] = useState([]);

  const navigate = useNavigate();


  const [title, setTitle] = useState("");

  const [amount, setAmount] = useState("");

  const [category, setCategory] = useState("Food");

  const [type, setType] = useState("expense");


  const token = localStorage.getItem("token");





  const filteredUsers = users.filter(user =>

    user.name
      .toLowerCase()
      .includes(userSearch.toLowerCase())

  );




  const filteredExpenses = expenses.filter(item =>

    item.title
      .toLowerCase()
      .includes(transactionSearch.toLowerCase())

  );





  const fetchUsers = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/users",

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setUsers(res.data);

    }

    catch (error) {

      console.log(error);

    }

  };



  const updateUser = async()=>{

console.log("UPDATE CLICKED");
console.log(editingUser);


try{

const response = await axios.put(

`http://localhost:5000/api/users/${editingUser._id}`,

{
name: editingUser.name,
email: editingUser.email,
role: editingUser.role
},

{
headers:{
Authorization:`Bearer ${token}`
}
}

);


console.log("SERVER RESPONSE",response.data);


alert("User Updated");


setEditingUser(null);

fetchUsers();


}
catch(error){

console.log("UPDATE ERROR");
console.log(error.response?.data);
console.log(error.message);

}


};


  const fetchUserStats = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/users/stats",

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setUserStats(res.data);

    }

    catch (error) {

      console.log(error);

    }

  };


  const fetchExpenses = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/expenses/all",

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setExpenses(res.data);


    }

    catch (error) {

      console.log(error);

    }

  };

  const fetchCharts = async () => {

    const headers = {

      Authorization: `Bearer ${token}`

    };


    const m = await axios.get(

      "http://localhost:5000/api/expenses/monthly",

      { headers }

    );


    const y = await axios.get(

      "http://localhost:5000/api/expenses/yearly",

      { headers }

    );


    setMonthly(m.data);

    setYearly(y.data);

  };

  useEffect(() => {

    fetchUsers();

    fetchUserStats();

    fetchExpenses();

    fetchCharts();


  }, []);

  const deleteUser = async (id) => {


    if (!window.confirm("Delete this user?"))
      return;


    try {


      await axios.delete(

        `http://localhost:5000/api/users/${id}`,

        {

          headers: {
            Authorization: `Bearer ${token}`
          }

        }

      );


      alert("User Deleted");


      fetchUsers();

      fetchUserStats();


    }


    catch (error) {

      console.log(error);

    }

  };

  const addExpense = async () => {


    try {


      await axios.post(

        "http://localhost:5000/api/expenses",

        {

          title,

          amount: Number(amount),

          category,

          type,

          user: selectedUser

        },

        {

          headers: {
            Authorization: `Bearer ${token}`
          }

        }

      );
      alert("Expense Added");


      setTitle("");

      setAmount("");


      fetchExpenses();

      fetchUserStats();


    }


    catch (error) {

      console.log(error);

    }

  };
  const logout = () => {


    localStorage.clear();

    window.location.href = "/";


  };

  return (


    <div className="admin-container dark-admin">


      <div className="admin-header">


        <h1>
          Admin Dashboard
        </h1>



        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>





        <h2>
          Add Expense
        </h2>




        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />



        <input
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />





        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >

          <option value="expense">
            Expense
          </option>

          <option value="income">
            Income
          </option>

        </select>





        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />





        <select

          value={selectedUser}

          onChange={(e) => setSelectedUser(e.target.value)}

        >


          <option value="">
            Select User
          </option>



          {

            users.map(user => (


              <option

                key={user._id}

                value={user._id}

              >

                {user.name}

              </option>


            ))

          }


        </select>





        <button onClick={addExpense}>
          ➕ Add
        </button>









        <div className="admin-stats">


          <div className="admin-stat-card">

            <FaUsers className="admin-icon" />

            <h3>Total Users</h3>

            <p>
              {users.length}
            </p>

          </div>




          <div className="admin-stat-card income-admin">

            <FaMoneyBillWave className="admin-icon" />

            <h3>Total Income</h3>

            <p>
              ₹{
                userStats.reduce(
                  (a, b) => a + b.income, 0
                )
              }
            </p>

          </div>





          <div className="admin-stat-card expense-admin">

            <FaChartLine className="admin-icon" />

            <h3>Total Expense</h3>

            <p>
              ₹{
                userStats.reduce(
                  (a, b) => a + b.expense, 0
                )
              }
            </p>

          </div>


        </div>







        <h2>
          User Financial Summary
        </h2>



        <ExpenseCharts

          monthly={monthly}

          yearly={yearly}

          users={userStats}

        />








        <h2 className="admin-section-title">

          Users Management

        </h2>






        <input

          className="admin-search"

          placeholder="🔍 Search users..."

          value={userSearch}

          onChange={(e) => setUserSearch(e.target.value)}

        />







        <div className="users-grid">



          {

            filteredUsers.map(user => (


              <div

                className="admin-user-card-mini"

                key={user._id}

              >


                <h3>
                  {user.name}
                </h3>


                <p>
                  {user.email}
                </p>




                <button
                  onClick={() => navigate(`/admin/user/${user._id}`)}
                >
                  <FaEye /> View User
                </button>

                <button

                  onClick={() => {

                    setEditingUser({

                      ...user,

                      role: user.role || "user"

                    })

                  }}

                >

                  ✏ Edit User

                </button>


                <button
                  className="delete-user-btn"
                  onClick={() => deleteUser(user._id)}
                >
                  <FaTrash /> Delete User
                </button>


              </div>


            ))

          }



        </div>



      </div>


      {
        editingUser && (

          <div className="edit-user-box">


            <h2>
              Edit User
            </h2>



            <input

              value={editingUser.name}

              onChange={(e) =>

                setEditingUser({

                  ...editingUser,

                  name: e.target.value

                })

              }

            />




            <input

              value={editingUser.email}

              onChange={(e) =>

                setEditingUser({

                  ...editingUser,

                  email: e.target.value

                })

              }

            />





            <select

              value={editingUser.role || "user"}

              onChange={(e) =>

                setEditingUser({

                  ...editingUser,

                  role: e.target.value

                })

              }

            >


              <option value="user">
                User
              </option>


              <option value="admin">
                Admin
              </option>


            </select>




            <button

              onClick={updateUser}

            >

              Save Changes

            </button>




            <button

              onClick={() => setEditingUser(null)}

            >

              Cancel

            </button>



          </div>

        )
      }





      <h2>
        All Transactions
      </h2>



      <input

        className="admin-search"

        placeholder="Search transactions..."

        value={transactionSearch}

        onChange={(e) => setTransactionSearch(e.target.value)}

      />





      <table className="admin-table">


        <thead>

          <tr>

            <th>User</th>
            <th>Title</th>
            <th>Amount</th>
            <th>Type</th>

          </tr>

        </thead>


        <tbody>


          {

            filteredExpenses.map(item => (


              <tr key={item._id}>


                <td>
                  {item.user?.name}
                </td>


                <td>
                  {item.title}
                </td>


                <td>
                  ₹{item.amount}
                </td>


                <td>
                  {item.type}
                </td>


              </tr>


            ))


          }


        </tbody>


      </table>





    </div>


  )


}


export default AdminDashboard;