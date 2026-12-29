import { NavLink } from "react-router";
import "./NavBar.css";

interface NavBarProps {
    isAuthenticated: boolean;
    userEmail: string;
    onLogout: () => void;
}

function NavBar({ isAuthenticated, userEmail, onLogout }: NavBarProps) {

    return (
        <nav>
            <ul>
                {!isAuthenticated && (
                    <li>
                        <NavLink to="/auth">Auth</NavLink>
                    </li>
                )}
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
                {isAuthenticated && (
                    <>
                        <li>{userEmail}</li>
                        <li>

                            <button onClick={onLogout}>Logout</button>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    )
}

export default NavBar;