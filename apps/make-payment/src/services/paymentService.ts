export interface PaymentData {
    payeeName: string;
    amount: string;
    paymentDate: string;
    fromAccount: string;
}

export interface PaymentResponse {
    id: number;
    payee_name: string;
    amount: string;
    payment_date: string;
    from_account: string;
}

const API_URL = "http://localhost:8001";

export const createPayment = async (
    payment: PaymentData
): Promise<PaymentResponse> => {
    const response = await fetch(`${API_URL}/payments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            payee_name: payment.payeeName,
            amount: payment.amount,
            payment_date: payment.paymentDate,
            from_account: payment.fromAccount
        })
    });

    if (!response.ok) {
        throw new Error("Failed to submit payment");
    }

    return response.json();
};