import "./App.css"
import { useState, type ChangeEvent } from "react";
import { createPayment } from "./services/paymentService";

interface PaymentFormData {
    payeeName: string;
    amount: string;
    paymentDate: string;
    fromAccount: string;
}

function App() {
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [submittedPayment, setSubmittedPayment] = useState<PaymentFormData | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState<PaymentFormData>({
        payeeName: "",
        amount: "",
        paymentDate: "",
        fromAccount: ""
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSuccessMessage("");
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await createPayment(formData);

            setSubmittedPayment({ ...formData });
            setSuccessMessage("Payment submitted successfully!");

            setFormData({
                payeeName: "",
                amount: "",
                paymentDate: "",
                fromAccount: ""
            });
        } catch (error) {
            setErrorMessage("Unable to submit payment. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div>
            <h1>Make Payment</h1>

            <form className="payment-form" onSubmit={handleSubmit}>
                <label htmlFor="payeeName">Payee Name</label>
                <input
                    id="payeeName"
                    name="payeeName"
                    type="text"
                    placeholder="Enter payee name"
                    value={formData.payeeName}
                    onChange={handleChange}
                    required
                />
                <label htmlFor="amount">Payment Amount</label>
                <input
                    id="amount"
                    type="number"
                    name="amount"
                    placeholder="Enter amount"
                    min="0.01"
                    step="0.01"
                    max="100000"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="paymentDate">Payment Date</label>
                <input
                    id="paymentDate"
                    type="date"
                    name="paymentDate"
                    value={formData.paymentDate}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="fromAccount">From Account</label>
                <select id="fromAccount"
                    name="fromAccount"
                    value={formData.fromAccount}
                    onChange={handleChange}
                    required
                >
                    <option value="" disabled>
                        Select an account
                    </option>
                    <option value="checking">Checking - ****1234</option>
                    <option value="savings">Savings - ****5678</option>
                </select>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Processing Payment..." : "Submit Payment"}
                </button>
            </form>

            {successMessage && <p className="success-message">{successMessage}</p>}
            {errorMessage && (
                <p className="error-message">{errorMessage}</p>
            )}
            {submittedPayment && (
                <div className="payment-summary">
                    <h3>Payment Confirmation</h3>
                    <p>Payee: {submittedPayment.payeeName}</p>
                    <p>Amount: ${Number(submittedPayment.amount).toFixed(2)}</p>
                    <p>Payment Date: {submittedPayment.paymentDate}</p>
                    <p>
                        From Account: {
                            submittedPayment.fromAccount === "checking"
                                ? "Checking - ****1234"
                                : "Savings - ****5678"
                        }
                    </p>
                </div>
            )}
        </div>
    );
}

export default App;