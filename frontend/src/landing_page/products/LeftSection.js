function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
  imageSize
}) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-6 p-5">
          <img src={imageURL} style={{width: imageSize}}/>
        </div>
        <div className="col-2"></div>
        <div className="col-4 p-4 " style={{marginTop: "80px"}}>
          <h1 className="fs-3">{productName}</h1>
          <p>{productDescription}</p>
          <div className="mt-4">
            <a href={tryDemo}>Try Demo<i class="fa-solid fa-arrow-right"></i></a>
            <a href={learnMore} style={{marginLeft: "60px"}}>Learn More<i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div className="mt-4">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore} style={{marginLeft: "40px"}}>
              <img src="media/images/appstoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
