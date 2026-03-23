import React from 'react';
import Modal from './Modal';

interface ConfirmDialogProps {
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmDialogProps) {
    return (
        <Modal
            title="Confirm Action"
            onClose={onCancel}
            footer={
                <div className="flex justify-end gap-3">
                    <button className="px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors" onClick={onCancel}>Cancel</button>
                    <button className="px-4 py-2 text-sm font-medium text-white bg-red-600/80 rounded-lg hover:bg-red-500 transition-colors shadow-lg shadow-red-900/20" onClick={onConfirm}>Delete</button>
                </div>
            }
        >
            <div className="py-4">
                <p className="text-gray-300">{message}</p>
                <p className="mt-2 text-sm text-red-400 font-medium">This action cannot be undone.</p>
            </div>
        </Modal>
    );
}
