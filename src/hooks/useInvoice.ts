import { useState, useEffect } from 'react';
import { InvoiceData, InvoiceItem, initialInvoiceData } from '../types';

export function useInvoice() {
    const [invoice, setInvoice] = useState<InvoiceData>(() => {
        const saved = localStorage.getItem('invoice-data');
        return saved ? JSON.parse(saved) : initialInvoiceData;
    });

    useEffect(() => {
        localStorage.setItem('invoice-data', JSON.stringify(invoice));
    }, [invoice]);

    const updateSender = (field: keyof InvoiceData['sender'], value: string) => {
        setInvoice((prev) => ({
            ...prev,
            sender: { ...prev.sender, [field]: value },
        }));
    };

    const updateRecipient = (field: keyof InvoiceData['recipient'], value: string) => {
        setInvoice((prev) => ({
            ...prev,
            recipient: { ...prev.recipient, [field]: value },
        }));
    };

    const updateDetails = (field: keyof InvoiceData, value: string | number | any) => {
        setInvoice((prev) => ({ ...prev, [field]: value }));
    };

    const updateBankDetails = (field: keyof InvoiceData['bankDetails'], value: string) => {
        setInvoice((prev) => ({
            ...prev,
            bankDetails: { ...prev.bankDetails, [field]: value },
        }));
    };

    const addItem = () => {
        setInvoice((prev) => ({
            ...prev,
            items: [
                ...prev.items,
                {
                    id: crypto.randomUUID(),
                    description: '',
                    code: '',
                    quantity: 1,
                    unit: 'Pcs',
                    unitPrice: 0,
                    vatRate: 7.5,
                },
            ],
        }));
    };

    const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
        setInvoice((prev) => ({
            ...prev,
            items: prev.items.map((item) =>
                item.id === id ? { ...item, [field]: value } : item
            ),
        }));
    };

    const removeItem = (id: string) => {
        setInvoice((prev) => ({
            ...prev,
            items: prev.items.filter((item) => item.id !== id),
        }));
    };

    const calculateSubtotal = () => {
        return invoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    };

    const calculateDiscount = () => {
        const subtotal = calculateSubtotal();
        return subtotal * (invoice.discountRate / 100);
    };

    const calculateNetValue = () => {
        return calculateSubtotal() - calculateDiscount();
    };

    const calculateTax = () => {
        const itemTax = invoice.items.reduce((sum, item) => {
            return sum + (item.quantity * item.unitPrice * (item.vatRate / 100));
        }, 0);
        const globalTax = calculateNetValue() * (invoice.taxRate / 100);
        return itemTax + globalTax;
    };

    const calculateTotal = () => {
        return calculateNetValue() + calculateTax();
    };

    return {
        invoice,
        updateSender,
        updateRecipient,
        updateDetails,
        updateBankDetails,
        addItem,
        updateItem,
        removeItem,
        calculateSubtotal,
        calculateDiscount,
        calculateNetValue,
        calculateTax,
        calculateTotal,
        setInvoice,
    };
}
