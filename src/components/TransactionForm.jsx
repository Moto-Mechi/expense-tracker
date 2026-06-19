function TransactionForm({

title,
setTitle,

amount,
setAmount,

type,
setType,

category,
setCategory,

date,
setDate,

addTransaction

}){


return(


<div className="form-card">


<h2>
Add Transaction
</h2>



<input

className="form-input"

type="text"

placeholder="Transaction title"

value={title}

onChange={(e)=>setTitle(e.target.value)}

/>




<input

className="form-input"

type="number"

placeholder="Amount"

value={amount}

onChange={(e)=>setAmount(e.target.value)}

/>




<select

className="form-input"

value={type}

onChange={(e)=>setType(e.target.value)}

>


<option value="income">
Income
</option>


<option value="expense">
Expense
</option>


</select>



<select

className="form-input"

value={category}

onChange={(e)=>setCategory(e.target.value)}

>

{
type === "expense" ? (
<>

<option>Food</option>

<option>Travel</option>

<option>Shopping</option>

<option>Bills</option>

<option>Entertainment</option>

<option>Healthcare</option>

<option>Other</option>

</>
) : (
<>

<option>Salary</option>

<option>Freelance</option>

<option>Business</option>

<option>Investment</option>

<option>Bonus</option>

<option>Other</option>

</>
)
}

</select>




<input

className="form-input"

type="date"

value={date}

onChange={(e)=>setDate(e.target.value)}

/>



<button

className="add-btn"

onClick={addTransaction}

>


 Add Transaction


</button>



</div>


)

}


export default TransactionForm;