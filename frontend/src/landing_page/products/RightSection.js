function RightSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
  marginTop
}) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-4 p-4 " style={{ marginTop: "220px" }}>
          <h1 className="fs-3">{productName}</h1>
          <p>{productDescription}</p>
          <div className="mt-4">
            <a href={learnMore}>
              Learn More<i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
        <div className="col-1"></div>
        <div className="col-6 p-5" style={{marginTop: marginTop}}>
          <img src={imageURL} />
        </div>
        <div className="col-1"></div>   
      </div>
    </div>
  );
}

export default RightSection;
