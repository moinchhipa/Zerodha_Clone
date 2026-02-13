import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5 fs-3 mb-3">404 Not Found</h1>
        <p>Sorry, the page you are looking for does not exist.</p>
        <Link to="/">
          <button className="signup-btn mt-2">Go Home</button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
