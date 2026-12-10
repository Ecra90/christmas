import { Link } from "react-router-dom";
import { ShoppingBag, Flower2 } from "lucide-react";

function Navbar() {
return (
<nav className="navbar">
<Link to="/" className="logo">
<span>❄</span> Christmas Wonderland
</Link>

        <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/garden">Flower Garden</Link>
            <Link to="/bouquet">Create Bouquet</Link>
            <Link to="/wishes">Christmas Wishes</Link>
            <Link to="/tree">Christmas Tree</Link>
        </div>

        <Link to="/garden" className="shop-button">
    Shop Flowers
</Link>
    </nav>
);

}

export default Navbar;