import { useEffect, useState } from "react";
import { getPayments, deletePayment, type Payment } from "./services/paymentService";
// @ts-ignore CSS is loaded by the bundler and has no TypeScript declarations.
import "./App.css"
import ConfirmationModal from "./components/ConfirmationModal";

function App() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [paymentToDelete, setPaymentToDelete] = useState<number | null>(null);
    useEffect(() => {
        // Fetch payments when the component loads
        const fetchPayments = async () => {
            try {
                const data = await getPayments();
                setPayments(data);
            } catch (error) {
                console.error("Failed to fetch payments:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPayments();
    }, []);

    const handleDelete = async (paymentId: number) => {


        try {
            await deletePayment(paymentId);

            setPayments((prevPayments) =>
                prevPayments.filter((payment) => payment.id !== paymentId)
            );

            setPaymentToDelete(null);

        } catch (error) {
            console.error("Failed to delete payment:", error);
            alert("Unable to delete payment. Please try again.");
        }
    };

    return (
        <>
            <h1>Manage Payments</h1>

            {isLoading && <p>Loading payments...</p>}

            {!isLoading && payments.length === 0 && (
                <p>No payments found.</p>
            )}

            {!isLoading && payments.length > 0 && (
                <div>
                    {payments.map((payment) => (
                        <div className="payment-card" key={payment.id}>
                            <div className="payment-details">
                                <h3>{payment.payee_name}</h3>
                                <p>Amount: ${Number(payment.amount).toFixed(2)}</p>
                                <p>From Account: {payment.from_account}</p>
                            </div>

                            <div className="payment-actions">
                                <p>{payment.payment_date}</p>

                                <button
                                    type="button"
                                    onClick={() => setPaymentToDelete(payment.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            )}

            {paymentToDelete !== null && (
                <ConfirmationModal
                    title="Confirm Payment Deletion"
                    message="Are you sure you want to delete this payment? This action cannot be undone."
                    onCancel={() => setPaymentToDelete(null)}
                    onConfirm={() => handleDelete(paymentToDelete)}
                />
            )}
        </>
    )
}

export default App;