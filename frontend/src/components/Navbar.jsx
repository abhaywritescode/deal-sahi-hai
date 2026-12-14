import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import isAuthenticated from "../utils/isAuthenticated";

function Navbar() {
    const [_isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        (async () => {
            if (await isAuthenticated()) {
                setIsAuthenticated(true);
            }
        })();
    }, []);

    return (
        <>
            <nav className="navbar navbar-expand-lg bg-light">
                <div className="container">
                    <Link className="navbar-brand" to="/"><img src="/favicon.png" alt="" height={40} /></Link>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link" href="#whyUseDealSahiHai">Why Use DealSahiHai?</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#howItWorks">How It Works?</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#features">Features</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#faqs">FAQs</a>
                            </li>
                        </ul>

                        <div className="d-flex">
                            {!_isAuthenticated && (
                                <>
                                    <Link className="btn btn-secondary mx-2" to="/login">Login</Link>
                                    <Link className="btn btn-primary" to="/register">Register</Link>
                                </>
                            )}
                            {_isAuthenticated && (
                                <>
                                    <div className="dropdown">
                                        <button className="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown"><i className="bi bi-person-circle me-2"></i></button>
                                        <ul className="dropdown-menu">
                                            <li><Link className="dropdown-item" to="/account">My Account</Link></li>
                                            <li><Link className="dropdown-item" to="/dashboard">Dashboard</Link></li>
                                            <li><Link className="dropdown-item" to="/logout">Logout</Link></li>
                                        </ul>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;