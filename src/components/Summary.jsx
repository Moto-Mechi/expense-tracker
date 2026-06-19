import { MdTrendingUp } from "react-icons/md";
import { MdTrendingDown } from "react-icons/md";

function Summary({ income, expense }) {
  return (
    <div className="summary">
      <div className="income">

  <MdTrendingUp size={35}/>

  <h4>Total Income</h4>

  <p>₹{income}</p>

</div>


<div className="expense">

  <MdTrendingDown size={35}/>

  <h4>Total Expense</h4>

  <p>₹{expense}</p>

</div>
    </div>
  );
}

export default Summary;