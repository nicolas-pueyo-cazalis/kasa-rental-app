import { Link, NavLink } from "react-router";
import logo from "../assets/logo-header.svg";
import "./Header.scss";

function Header() {
    return (
        <header className="header">
            <Link to="/" className="header__logo">
                <img src={logo} alt="Kasa, retour à l'accueil" />
            </Link>
            <nav className="header__nav">
                <NavLink to="/" end>
                    Accueil
                </NavLink>
                <NavLink to="/about">A Propos</NavLink>
            </nav>
        </header>
    );
}

export default Header;
