import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";


function ExpenseCharts({monthly, yearly, users=[]}) {



const months = [
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
];



const monthlyData = months.map((month,index)=>{

const found = monthly.find(
(item)=>item._id.month === index+1
);


return {

month,

expense: found ? found.total : 0

};


});




const currentYear = new Date().getFullYear();


const yearlyData = [];


for(let i = currentYear - 5; i <= currentYear; i++){

const found = yearly.find(
(item)=>item._id.year === i
);


yearlyData.push({

year:i,

expense: found ? found.total : 0

});


}




const userData = users.map((user)=>{

return {

name:user.name,

expense:user.expense || 0

};

});




return (

<div>


<h2>📅 Monthly Expense</h2>


<ResponsiveContainer width="100%" height={350}>

<BarChart data={monthlyData}>

<CartesianGrid />

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip 
formatter={(value)=>`₹${value}`}
/>


<Bar
dataKey="expense"
fill="#ff4d4d"
radius={[8,8,0,0]}
/>


</BarChart>

</ResponsiveContainer>





<h2>📆 Yearly Expense</h2>


<ResponsiveContainer width="100%" height={350}>


<BarChart data={yearlyData}>


<CartesianGrid/>


<XAxis dataKey="year"/>


<YAxis/>


<Tooltip 
formatter={(value)=>`₹${value}`}
/>


<Bar
dataKey="expense"
fill="#4d79ff"
radius={[8,8,0,0]}
/>


</BarChart>


</ResponsiveContainer>





{
users.length > 0 && (

<>

<h2>👥 User Spending</h2>


<ResponsiveContainer width="100%" height={350}>


<BarChart 
data={userData}
margin={{
top:20,
right:30,
left:20,
bottom:50
}}
>


<CartesianGrid/>


<XAxis 
dataKey="name"
angle={-25}
textAnchor="end"
/>


<YAxis/>


<Tooltip 
formatter={(value)=>`₹${value}`}
/>


<Bar

dataKey="expense"

fill="#00cc88"

radius={[8,8,0,0]}

/>


</BarChart>


</ResponsiveContainer>


</>

)
}


</div>

)
}
export default ExpenseCharts;