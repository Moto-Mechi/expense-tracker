function TransactionList({

transactions,
deleteTransaction,
onEdit

}){


return(

<div className="history-card">


<h2>
Transaction History
</h2>



{

transactions.length===0 ?

<p className="empty">
No Transactions
</p>


:


transactions.map((t)=>(


<div className="transaction-card"

key={t._id}

>


<div className="transaction-left">


<h3>
{t.title}
</h3>


<p>
{t.category} • {t.date?.split("T")[0]}
</p>


</div>




<div className="transaction-right">


<h3

className={
t.type==="income"
?
"income-money"
:
"expense-money"
}

>


{t.type==="income" ? "+" : "-"}

₹{t.amount}


</h3>



<div className="action-buttons">


<button

className="edit-button"

onClick={()=>onEdit(t)}

>

✏ Edit

</button>



<button

className="delete-button"

onClick={()=>deleteTransaction(t._id)}

>

🗑 Delete

</button>


</div>



</div>


</div>


))


}



</div>


)


}


export default TransactionList;