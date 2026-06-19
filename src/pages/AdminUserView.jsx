import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";


function AdminUserView(){

const {id}=useParams();

const navigate = useNavigate();

const [data,setData]=useState(null);



useEffect(()=>{


const fetchUser = async()=>{


try{


const token = localStorage.getItem("token");


const res = await axios.get(

`http://localhost:5000/api/users/${id}`,

{

headers:{

Authorization:`Bearer ${token}`

}

}

);


console.log("USER DATA:",res.data);


setData(res.data);



}

catch(error){

console.log(error);

}


};



fetchUser();


},[id]);





if(!data){


return(

<div className="admin-user-loading">

Loading User...

</div>

)


}




return(


<div className="admin-user-page">



<div className="admin-user-card">



<button

className="admin-back-btn"

onClick={()=>navigate("/")}

>

← Back

</button>




<h1 className="user-details-title">

User Details

</h1>





<h2>

{data.user.name}

</h2>



<p>

{data.user.email}

</p>





<div className="admin-summary">



<div className="summary-box">

<h3>

Income

</h3>

<p>

₹{data.summary.income}

</p>

</div>





<div className="summary-box">

<h3>

Expense

</h3>

<p>

₹{data.summary.expense}

</p>

</div>





<div className="summary-box">

<h3>

Balance

</h3>

<p>

₹{data.summary.balance}

</p>

</div>



</div>






<h2>

Transactions

</h2>





{

data.transactions.length === 0 ?


<p>

No transactions

</p>


:


data.transactions.map((item)=>(


<div

key={item._id}

className="admin-transaction"

>


<h3>

{item.title}

</h3>


<p>

₹{item.amount}

</p>


<p>

{item.type}

</p>


</div>


))


}



</div>



</div>



)


}



export default AdminUserView;