import { Link } from 'react-router-dom'

const Navbar = () => {
    return ( 
        <div className="navbar">
            <h1>Dojo Blog</h1>
        <div className="links">
            <Link exact to="/">Home</Link>
            <Link exact to="/Create">New Blog</Link>
        </div>
        </div>
     );
}
 
export default Navbar;