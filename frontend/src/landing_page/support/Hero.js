function Hero() {
  return (
    <section className="container-fluid" id="support-hero">
      <div className="" id="supportWrapper">
        <h3 className="fs-4 mt-4" style={{ display: "inline-block" }}>
          Support Portal
        </h3>
        <a href="" className="mt-4">
          Track tickets
        </a>
      </div>
      <div className="row mb-5 mt-5" id="sup-links">
        <div className="col-6 sup-links">
          <h1 className="fs-2">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input
            type="text"
            className="form-control mt-4"
            placeholder="Search for an answer or browse help topics to create a ticket"
          />
          <br />
          <a href="">Track account opening</a>
          <a href="">Track segment activation</a>
          <a href="">Intraday margins</a>
          <a href="">Kite user manual</a>
        </div>
        <div className="col-1"></div> 
        <div className="col-5 p-3" id="fp-links">
          <h1 className="fs-3 mb-3">Featured</h1>
          <ol>
            <li>
              <a href="">Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a href="">Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
