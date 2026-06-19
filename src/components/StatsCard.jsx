function StatsCard({ total }) {
  return (
    <div className="summary-card">
      <h3>Total Transactions</h3>
      <h2>{total}</h2>
    </div>
  );
  
}


export default StatsCard;