import { NavLink } from "react-router";
import "./NavBar.css";

function NavBar() {


    return (
        <nav>
            <ul>
                <li>
                    <NavLink
                        to="/auth"
                        className={({ isActive }) =>
                            isActive ? "active-link" : "nav-link"
                        }
                    >
                        Auth
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/make-payment"
                        className={({ isActive }) =>
                            isActive ? "active-link" : "nav-link"
                        }> Make Payment</NavLink>
                </li>
                <li>
                    <NavLink to="/manage-payments"
                        className={({ isActive }) =>
                            isActive ? "active-link" : "nav-link"
                        }> Manage Payments</NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default NavBar;