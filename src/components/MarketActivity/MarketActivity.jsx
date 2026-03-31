import RecentTransactions from "../RecentTransactions/RecentTransactions";
import "./MarketActivity.css";

export default function MarketActivity() {
  return (
    <div className="transactions-row">
      <RecentTransactions />
    </div>
  );
}
