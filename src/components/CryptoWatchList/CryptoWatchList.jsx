import CardHeader from "../CardHeader/CardHeader";
import "./CryptoWatchList.css";

export default function CryptoWatchList() {
  return (
    <div className="card watchlist-card">
      <CardHeader cardTitle="Watchlist">
        <button className="add-btn">+ Add</button>
      </CardHeader>

      <div className="watchlist">
        <div className="watchlist-item">
          <div className="watchlist-coin">
            <div className="coin-icon btc">₿</div>
            <div className="coin-info">
              <span className="coin-name">Bitcoin</span>
              <span className="coin-symbol">BTC</span>
            </div>
          </div>
          <div className="watchlist-data">
            <span className="coin-price">$43,256</span>
            <span className="coin-change positive">+2.34%</span>
          </div>
          <svg className="sparkline" viewBox="0 0 50 20">
            <polyline
              points="0,15 8,12 16,14 24,8 32,10 40,5 50,7"
              fill="none"
              stroke="#6b8e6b"
              strokeWidth="1.5"
            />
          </svg>
        </div>
        <div className="watchlist-item">
          <div className="watchlist-coin">
            <div className="coin-icon eth">Ξ</div>
            <div className="coin-info">
              <span className="coin-name">Ethereum</span>
              <span className="coin-symbol">ETH</span>
            </div>
          </div>
          <div className="watchlist-data">
            <span className="coin-price">$2,284</span>
            <span className="coin-change positive">+1.87%</span>
          </div>
          <svg className="sparkline" viewBox="0 0 50 20">
            <polyline
              points="0,12 8,10 16,13 24,9 32,11 40,6 50,8"
              fill="none"
              stroke="#6b8e6b"
              strokeWidth="1.5"
            />
          </svg>
        </div>
        <div className="watchlist-item">
          <div className="watchlist-coin">
            <div className="coin-icon xrp">✕</div>
            <div className="coin-info">
              <span className="coin-name">XRP</span>
              <span className="coin-symbol">XRP</span>
            </div>
          </div>
          <div className="watchlist-data">
            <span className="coin-price">$0.62</span>
            <span className="coin-change negative">-1.24%</span>
          </div>
          <svg className="sparkline" viewBox="0 0 50 20">
            <polyline
              points="0,8 8,10 16,7 24,12 32,9 40,14 50,12"
              fill="none"
              stroke="#c27878"
              strokeWidth="1.5"
            />
          </svg>
        </div>
        <div className="watchlist-item">
          <div className="watchlist-coin">
            <div className="coin-icon doge">Ð</div>
            <div className="coin-info">
              <span className="coin-name">Dogecoin</span>
              <span className="coin-symbol">DOGE</span>
            </div>
          </div>
          <div className="watchlist-data">
            <span className="coin-price">$0.082</span>
            <span className="coin-change positive">+5.67%</span>
          </div>
          <svg className="sparkline" viewBox="0 0 50 20">
            <polyline
              points="0,16 8,14 16,12 24,10 32,8 40,5 50,3"
              fill="none"
              stroke="#6b8e6b"
              strokeWidth="1.5"
            />
          </svg>
        </div>
        <div className="watchlist-item">
          <div className="watchlist-coin">
            <div className="coin-icon dot">●</div>
            <div className="coin-info">
              <span className="coin-name">Polkadot</span>
              <span className="coin-symbol">DOT</span>
            </div>
          </div>
          <div className="watchlist-data">
            <span className="coin-price">$7.45</span>
            <span className="coin-change positive">+3.21%</span>
          </div>
          <svg className="sparkline" viewBox="0 0 50 20">
            <polyline
              points="0,14 8,12 16,15 24,10 32,8 40,6 50,9"
              fill="none"
              stroke="#6b8e6b"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
