import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import ErrorBoundary from "./components/ErrorBoundary";
import NavBar from "./components/NavBar"



const AuthApp = lazy(() => import("auth/App"));
const MakePaymentApp = lazy(() => import("makePayment/App"));
const ManagePaymentsApp = lazy(() => import("managePayments/App"));

function App() {
    return (
        <BrowserRouter>
            <div>
                <h1>Payment Portal</h1>
                <NavBar />

                <Routes>
                    <Route path="/" element={<Navigate to="/auth" replace />} />
                    <Route path="/auth" element={
                        <ErrorBoundary fallback={<p>Auth is unavailable.</p>}>
                            <Suspense fallback={<p>Loading Auth...</p>}>
                                <AuthApp />
                            </Suspense>
                        </ErrorBoundary>
                    } />

                    <Route path="/make-payment" element={
                        <ErrorBoundary fallback={<p>Make Payment is unavailable.</p>}>
                            <Suspense fallback={<p>Loading Make Payment...</p>}>
                                <MakePaymentApp />
                            </Suspense>
                        </ErrorBoundary>
                    } />

                    <Route path="/manage-payments" element={
                        <ErrorBoundary fallback={<p>Manage Payments is unavailable.</p>}>
                            <Suspense fallback={<p>Loading Manage Payments...</p>}>
                                <ManagePaymentsApp />
                            </Suspense>
                        </ErrorBoundary>
                    } />

                    <Route path="*" element={<p>Page not found.</p>} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;