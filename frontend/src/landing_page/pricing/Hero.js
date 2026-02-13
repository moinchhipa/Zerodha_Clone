function Hero() {
  return (
    <div className="container">
      <div className="row text-center mb-5">
        <h1 className="mt-5 mb-4 fs-2">Pricing</h1>
        <p className="text-muted">Free equity investments and flat ₹20 intraday and F&O trades</p>
      </div>

      <div className="row text-center mt-5 p-5">
        <div className="col-4">
            <img src="media/images/pricingEquity.svg" style={{width: "70%"}}/>
            <h1 className="fs-4 mb-4">Free equity delivery</h1>
            <p className="text-muted">All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>

        <div className="col-4">
            <img src="media/images/intradayTrades.svg" style={{width: "70%"}}/>
            <h1 className="fs-4 mb-4">Intraday and F&O trades</h1>
            <p className="text-muted">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>

        <div className="col-4">
            <img src="media/images/pricingMF.svg" style={{width: "70%"}}/>
            <h1 className="fs-4 mb-4">Free direct mutual funds</h1>
            <p className="text-muted">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
