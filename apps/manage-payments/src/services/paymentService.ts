export interface Payment {
    id: number;
    payee_name: string;
    amount: string;
    payment_date: string;
    from_account: string;
}

const API_URL = "http://localhost:8001";

export const getPayments = async (): Promise<Payment[]> => {
    const response = await fetch(`${API_URL}/payments`);

    if (!response.ok) {
        throw new Error("Failed to fetch payments");
    }

    return response.json();
};

export const deletePayment = async (paymentId: number): Promise<void> => {
    const response = await fetch(`${API_URL}/payments/${paymentId}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete payment");
    }
};