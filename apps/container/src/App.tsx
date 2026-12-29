import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router";
import ErrorBoundary from "./components/ErrorBoundary";
import NavBar from "./components/NavBar"


const AuthApp = lazy(() => import("auth/App"));
const MakePaymentApp = lazy(() => import("makePayment/App"));
const ManagePaymentsApp = lazy(() => import("managePayments/App"));


function Portal() {
    const navigate = useNavigate();

    const [userEmail, setUserEmail] = useState(
        () => sessionStorage.getItem("userEmail") ?? ""
    );

    const [isAuthenticated, setIsAuthenticated] = useState(
        () => Boolean(sessionStorage.getItem("userEmail"))
    );

    const handleLogin = (email: string, password: string) => {
        setUserEmail(email);
        setIsAuthenticated(true);
        sessionStorage.setItem("userEmail", email);
        navigate("/make-payment");
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUserEmail("");
        sessionStorage.removeItem("userEmail");
    };

    return (
        <div>
            <h1>Payment Portal</h1>
            <NavBar
                isAuthenticated={isAuthenticated}
                userEmail={userEmail}
                onLogout={handleLogout} />

            <Routes>
                <Route path="/" element={<Navigate to="/auth" replace />} />
                <Route
                    path="/auth"
                    element={
                        isAuthenticated ? (
                            <Navigate to="/make-payment" replace />
                        ) : (
                            <ErrorBoundary
                                key="auth"
                                fallback={<p>Auth is unavailable.</p>}
                            >
                                <Suspense fallback={<p>Loading Auth...</p>}>
                                    <AuthApp onLogin={handleLogin} />
                                </Suspense>
                            </ErrorBoundary>
                        )
                    }
                />

                <Route path="/make-payment"
                    element={
                        isAuthenticated ? (
                            <ErrorBoundary fallback={<p>Make Payment is unavailable.</p>}>
                                <Suspense fallback={<p>Loading Make Payment...</p>}>
                                    <MakePaymentApp />
                                </Suspense>
                            </ErrorBoundary>
                        ) : (
                            <Navigate to="/auth" replace />
                        )
                    }
                />

                <Route path="/manage-payments"
                    element={
                        isAuthenticated ? (
                            <ErrorBoundary
                                key="manage-payments"
                                fallback={<p>Manage Payments is unavailable.</p>}
                            >
                                <Suspense fallback={<p>Loading Manage Payments...</p>}>
                                    <ManagePaymentsApp />
                                </Suspense>
                            </ErrorBoundary>
                        ) : (
                            <Navigate to="/auth" replace />
                        )
                    }
                />

                <Route path="*" element={<p>Page not found.</p>} />
            </Routes>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Portal />
        </BrowserRouter>
    );
}

export default App;