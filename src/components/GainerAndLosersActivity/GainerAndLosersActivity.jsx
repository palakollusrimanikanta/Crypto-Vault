import CardHeader from "../CardHeader/CardHeader";
import "./GainerAndLosersActivity.css";

export default function GainerAndLosersActivity() {
  return (
    <div className="card movers-card">
      <CardHeader cardTitle="Top Movers">
        <div className="movers-tabs">
          <button className="movers-tab active">Gainers</button>
          <button className="movers-tab">Losers</button>
        </div>
      </CardHeader>
      <div className="movers-list">
        <div className="mover-item">
          <div className="mover-rank">1</div>
          <div className="mover-coin">
            <div className="coin-icon sol">◎</div>
            <div className="coin-info">
              <span className="coin-name">Solana</span>
              <span className="coin-symbol">SOL</span>
            </div>
          </div>
          <div className="mover-data">
            <span className="mover-price">$98.42</span>
            <span className="mover-change positive">+12.4%</span>
          </div>
        </div>
        <div className="mover-item">
          <div className="mover-rank">2</div>
          <div className="mover-coin">
            <div className="coin-icon doge">Ð</div>
            <div className="coin-info">
              <span className="coin-name">Dogecoin</span>
              <span className="coin-symbol">DOGE</span>
            </div>
          </div>
          <div className="mover-data">
            <span className="mover-price">$0.082</span>
            <span className="mover-change positive">+8.5%</span>
          </div>
        </div>
        <div className="mover-item">
          <div className="mover-rank">3</div>
          <div className="mover-coin">
            <div className="coin-icon btc">₿</div>
            <div className="coin-info">
              <span className="coin-name">Bitcoin</span>
              <span className="coin-symbol">BTC</span>
            </div>
          </div>
          <div className="mover-data">
            <span className="mover-price">$43,256</span>
            <span className="mover-change positive">+8.2%</span>
          </div>
        </div>
        <div className="mover-item">
          <div className="mover-rank">4</div>
          <div className="mover-coin">
            <div className="coin-icon eth">Ξ</div>
            <div className="coin-info">
              <span className="coin-name">Ethereum</span>
              <span className="coin-symbol">ETH</span>
            </div>
          </div>
          <div className="mover-data">
            <span className="mover-price">$2,284</span>
            <span className="mover-change positive">+6.5%</span>
          </div>
        </div>
        <div className="mover-item">
          <div className="mover-rank">5</div>
          <div className="mover-coin">
            <div className="coin-icon ada">₳</div>
            <div className="coin-info">
              <span className="coin-name">Cardano</span>
              <span className="coin-symbol">ADA</span>
            </div>
          </div>
          <div className="mover-data">
            <span className="mover-price">$0.52</span>
            <span className="mover-change positive">+5.1%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
