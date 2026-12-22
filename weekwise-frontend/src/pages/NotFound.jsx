import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="text-center py-5">
      <h2>Page not found</h2>
      <p>This page does not exist.</p>
      <Link to="/">Back to Dashboard</Link>
    </div>
  );
};

export default NotFound;
