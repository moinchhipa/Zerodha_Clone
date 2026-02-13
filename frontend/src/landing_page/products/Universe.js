import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5 fs-3 mb-3">The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>
      <div className="row mt-5">
        <div className="col-4 p-3 text-center">
          <img src="media/images/smallcaseLogo.png" />
          <p className="text-small text-muted mt-3">
            Thematic investment platform
          </p>
        </div>
        <div className="col-4 p-3 text-center">
          <img src="media/images/streakLogo.png" style={{ width: "50%" }} />
          <p className="text-small text-muted mt-3">Algo & strategy platform</p>
        </div>
        <div className="col-4 p-3 text-center">
          <img
            src="media/images/sensibullLogo.svg"
            style={{ width: "70%", marginBottom: "16px" }}
          />
          <p className="text-small text-muted mt-3">Options Trading platform</p>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-4 p-3 text-center">
          <img
            src="media/images/zerodhaFundhouse.png"
            style={{ width: "65%" }}
          />
          <p className="text-small text-muted mt-3">Asset management</p>
        </div>
        <div className="col-4 p-3 text-center">
          <img src="media/images/goldenpiLogo.png" style={{ width: "65%" }} />
          <p className="text-small text-muted mt-3">Bonds trading platform</p>
        </div>
        <div className="col-4 p-3 text-center">
          <img src="media/images/dittoLogo.png" style={{ width: "50%" }} />
          <p className="text-small text-muted mt-3">Insurance</p>
        </div>
        <div className="col-12 text-center mt-4">
          <Link to="/signup">
            <button className="signup-btn mt-2">Sign up for free</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Universe;
