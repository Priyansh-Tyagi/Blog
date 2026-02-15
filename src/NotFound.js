import { Link } from "react-router-dom/cjs/react-router-dom.min";

const NotFound = () => {
    return ( 
        <div className="not-found">
            <h2>Page Not Found</h2>
            <p>Sorry, that page doesn't exist.</p>
            <Link to="/">Go back to the homepage...</Link>
        </div>
     );
}
 
export default NotFound;