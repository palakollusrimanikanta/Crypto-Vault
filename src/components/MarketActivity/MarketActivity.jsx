import CryptoWatchList from "../CryptoWatchList/CryptoWatchList";
import GainerAndLosersActivity from "../GainerAndLosersActivity/GainerAndLosersActivity";
import RecentTransactions from "../RecentTransactions/RecentTransactions";
import "./MarketActivity.css";

export default function MarketActivity() {
  return (
    <div className="transactions-row">
      <RecentTransactions />
      <GainerAndLosersActivity />
      <CryptoWatchList />
    </div>
  );
}
