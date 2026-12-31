// @ts-ignore CSS side-effect imports are handled by the bundler.
import "./ConfirmationModal.css";

interface ConfirmationModalProps {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmationModal = ({
    title,
    message,
    onConfirm,
    onCancel
}: ConfirmationModalProps) => {

    return (
        <div className="modal-overlay">
            <div
                className="confirmation-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                <h2 id="modal-title">{title}</h2>
                <p>{message}</p>

                <div className="modal-actions">
                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>

                    <button type="button" onClick={onConfirm}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;