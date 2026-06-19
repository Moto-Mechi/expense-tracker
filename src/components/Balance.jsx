import { FaWallet } from "react-icons/fa";
function Balance({ balance }) {
  return (
    <div className="balance-card">

  <div className="balance-icon">
    <FaWallet size={38}/>
  </div>

  <h3>Your Balance</h3>

  <h2>₹{balance}</h2>

</div>
  );
}

export default Balance;