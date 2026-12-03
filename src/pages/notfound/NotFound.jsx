import { Link } from "react-router-dom";
import "../info-pages.css";

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="info-cta">
        Return to Market
      </Link>
    </div>
  );
};

export default NotFound;
