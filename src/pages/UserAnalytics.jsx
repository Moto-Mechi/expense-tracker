import {useEffect,useState} from "react";
import axios from "axios";
import ExpenseCharts from "../components/ExpenseCharts";
import "./UserAnalytics.css";
import { useNavigate } from "react-router-dom";


function UserAnalytics(){


const [summary,setSummary]=useState({

totalIncome:0,
totalExpense:0,
balance:0

});


const [monthly,setMonthly]=useState([]);
const [yearly,setYearly]=useState([]);


const navigate = useNavigate();

const token = localStorage.getItem("token");





useEffect(()=>{

fetchData();

},[]);





const fetchData = async()=>{


try{


const headers={

Authorization:`Bearer ${token}`

};



const summaryRes = await axios.get(

"http://localhost:5000/api/expenses/summary",

{headers}

);



const monthRes = await axios.get(

"http://localhost:5000/api/expenses/monthly",

{headers}

);



const yearRes = await axios.get(

"http://localhost:5000/api/expenses/yearly",

{headers}

);





setSummary(summaryRes.data);

setMonthly(monthRes.data);

setYearly(yearRes.data);



}

catch(error){

console.log(error);

}



};







const logout = ()=>{


localStorage.clear();


window.location.href="/";


};









return(


<div className="analytics-page">





<div className="analytics-top-bar">





<button

className="dashboard-top-btn"

onClick={()=>navigate("/dashboard")}

>

Go To Dashboard

</button>






<button

className="logout-btn"

onClick={logout}

>

Logout

</button>





</div>








<h1>

My Financial Analytics

</h1>





<p className="subtitle">

Track your spending habits and financial growth

</p>









<div className="analytics-cards">






<div className="analytics-card income">


<h3>

Total Income

</h3>


<h2>

₹{summary.totalIncome}

</h2>


</div>







<div className="analytics-card expense">


<h3>

Total Expense

</h3>


<h2>

₹{summary.totalExpense}

</h2>


</div>







<div className="analytics-card balance">


<h3>

Current Balance

</h3>


<h2>

₹{summary.balance}

</h2>


</div>






</div>










<div className="chart-box">



<ExpenseCharts

monthly={monthly}

yearly={yearly}

/>



</div>







</div>


)


}



export default UserAnalytics;