function Awards() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-6 p-5">
          <img src="media/images/largestBroker.svg" />
        </div>
        <div className="col-6 p-5 mt-5">
          <h2>Largest stock broker in India</h2>
          <p className="mb-5">
            2+ million Zerodha clients contribute to over 15% all ratail order
            volumes in India daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li>
                  <p>Future and Options</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency derivatives</p>
                </li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>
                  <p>Stock & IPOs</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
                <li>
                  <p>Bonds and Gvot. Securities</p>
                </li>
              </ul>
            </div>
            <img src="media/images/pressLogos.png" style={{ width: "95%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;
