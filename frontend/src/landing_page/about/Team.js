import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row">
        <h1 className="fs-4 text-center mt-5 mb-2">
          People
        </h1>
        <div className="row">
            <div className="col-1"></div>
          <div className="col-5 text-center">
            <img src="media/images/nithinKamath.jpg" style={{borderRadius: "50%", width: "63%"}}/>
            <h3 className="fs-5 mt-4">Nithin Kamath</h3>
            <p className="mt-3">Founder, CEO</p>
          </div>

          <div className="col-6 mt-5">
            <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the<br/> hurdles he faced during his decade long stint as a trader. Today,<br/> Zerodha has changed the landscape of the Indian broking industry.</p>
            <p>He is a member of the SEBI Secondary Market Advisory Committee<br/> (SMAC) and the Market Data Advisory Committee (MDAC).</p>
            <p>Playing basketball is his zen.</p>
            <p>Connect on <a href="">Homepage</a> / <a href="">TradingQnA</a> / <a href="">Twitter</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;
