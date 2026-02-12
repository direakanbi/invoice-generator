import React from 'react';
import { useInvoice } from '../../hooks/useInvoice';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';
import { numberToWords } from '../../lib/numberToWords';

interface InvoicePreviewProps {
    data: ReturnType<typeof useInvoice>;
    className?: string;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ data, className }) => {
    const { invoice, calculateSubtotal, calculateDiscount, calculateNetValue, calculateTax, calculateTotal } = data;

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: invoice.currency,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        try {
            return format(new Date(dateString), 'dd/M/yy');
        } catch {
            return dateString;
        }
    };

    return (
        <div className={cn("bg-white text-black shadow-2xl print:shadow-none print:w-full text-xs font-sans", className)} style={{ minHeight: '297mm' }}>
            <div className="flex flex-col p-8 print:p-0 h-auto">

                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    {/* Logo and Company Info */}
                    <div className="w-1/2">
                        <img
                            src="/Letterheading.png"
                            alt="365 Energy Letterhead"
                            className="w-full h-auto object-contain max-h-[150px]"
                        />
                    </div>

                    {/* Transaction Metadata */}
                    <div className="w-1/3 flex flex-col gap-2">
                        <div className="border border-slate-300">
                            <div className="bg-slate-200 px-2 py-1 font-bold text-center border-b border-slate-300">Transaction Location</div>
                            <div className="px-2 py-1 text-center min-h-[30px] flex items-center justify-center">
                                {invoice.transactionLocation}
                            </div>
                        </div>
                        <div className="border border-slate-300 w-1/2 self-end">
                            <div className="bg-slate-200 px-2 py-1 font-bold text-center border-b border-slate-300">Issue Date</div>
                            <div className="px-2 py-1 text-center">
                                {formatDate(invoice.date)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Parties */}
                <div className="grid grid-cols-2 gap-8 mb-4 border-t-2 border-slate-800 pt-4">
                    <div>
                        <span className="font-bold block mb-1">Seller:</span>
                        <div className="text-sm font-bold">{invoice.sender.name}</div>
                    </div>
                    <div>
                        <span className="font-bold block mb-1">Customer:</span>
                        <div className="text-sm font-bold">{invoice.recipient.name}</div>
                        <div className="whitespace-pre-line text-[10px]">{invoice.recipient.address}</div>
                    </div>
                </div>

                {/* Invoice Title */}
                <div className="text-center mb-4">
                    <h2 className="text-xl font-bold uppercase tracking-widest border-b-2 border-slate-800 inline-block px-8">
                        Invoice {invoice.invoiceNumber}
                    </h2>
                </div>

                {/* Main Table */}
                <div className="flex-1">
                    <table className="w-full border-collapse border border-slate-300 break-inside-auto">
                        <thead className="print:table-header-group">
                            <tr className="bg-slate-200 text-[10px]">
                                <th className="border border-slate-300 p-1 w-8 text-center">No.</th>
                                <th className="border border-slate-300 p-1 text-left">Description</th>
                                <th className="border border-slate-300 p-1 w-16 text-center">Code</th>
                                <th className="border border-slate-300 p-1 w-12 text-center">Quantity</th>
                                <th className="border border-slate-300 p-1 w-12 text-center">Unit</th>
                                <th className="border border-slate-300 p-1 w-20 text-right">Unit price</th>
                                <th className="border border-slate-300 p-1 w-12 text-center">% VAT</th>
                                <th className="border border-slate-300 p-1 w-24 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items.map((item, index) => (
                                <tr key={item.id} className="text-[10px] break-inside-avoid page-break-inside-avoid">
                                    <td className="border border-slate-300 p-1 text-center">{index + 1}</td>
                                    <td className="border border-slate-300 p-1 font-medium">{item.description}</td>
                                    <td className="border border-slate-300 p-1 text-center">{item.code}</td>
                                    <td className="border border-slate-300 p-1 text-center">{item.quantity}</td>
                                    <td className="border border-slate-300 p-1 text-center">{item.unit}</td>
                                    <td className="border border-slate-300 p-1 text-right">{formatCurrency(item.unitPrice).replace(invoice.currency, '').trim()}</td>
                                    <td className="border border-slate-300 p-1 text-center">{item.vatRate}%</td>
                                    <td className="border border-slate-300 p-1 text-right font-bold">
                                        {formatCurrency(item.quantity * item.unitPrice).replace(invoice.currency, '').trim()}
                                    </td>
                                </tr>
                            ))}
                            {/* Empty rows filler if needed */}
                        </tbody>
                    </table>
                </div>

                {/* Totals Section */}
                <div className="flex justify-end mt-4 break-inside-avoid">
                    <div className="w-1/2">
                        <table className="w-full border-collapse border border-slate-300 text-[10px]">
                            <thead>
                                <tr className="bg-slate-200">
                                    <th className="border border-slate-300 p-1">Tax Rates</th>
                                    <th className="border border-slate-300 p-1">Net Value</th>
                                    <th className="border border-slate-300 p-1">Tax Value</th>
                                    <th className="border border-slate-300 p-1">Gross Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border border-slate-300 p-1 text-center">{invoice.taxRate}%</td>
                                    <td className="border border-slate-300 p-1 text-right">{formatCurrency(calculateNetValue()).replace(invoice.currency, '')}</td>
                                    <td className="border border-slate-300 p-1 text-right">{formatCurrency(calculateTax()).replace(invoice.currency, '')}</td>
                                    <td className="border border-slate-300 p-1 text-right">{formatCurrency(calculateTotal()).replace(invoice.currency, '')}</td>
                                </tr>
                            </tbody>
                        </table>

                        <div className="mt-4 space-y-1 text-xs">
                            <div className="flex justify-between font-bold border-b border-slate-300 pb-1">
                                <span>Total</span>
                                <span>{formatCurrency(calculateSubtotal())}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Discount {invoice.discountRate.toFixed(2)}%</span>
                                <span>- {formatCurrency(calculateDiscount())}</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg border-t-2 border-slate-800 pt-1 mt-1">
                                <span>Amount Due</span>
                                <span>{formatCurrency(calculateTotal())}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Amount in Words */}
                <div className="mt-4 border-t border-slate-300 pt-2 break-inside-avoid">
                    <span className="font-bold text-xs uppercase mr-2">Amount in words:</span>
                    <span className="text-xs italic capitalize">{numberToWords(calculateTotal(), invoice.currency)}</span>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-8">
                    {/* Signatures */}
                    <div className="flex justify-between gap-16 mb-8">
                        <div className="border shadow-sm h-24 w-full relative">
                            <span className="absolute top-1 left-2 text-[10px] text-slate-500 uppercase">Sales person signature</span>
                        </div>
                        <div className="border shadow-sm h-24 w-full relative">
                            <span className="absolute top-1 left-2 text-[10px] text-slate-500 uppercase">Buyer signature</span>
                        </div>
                    </div>

                    {/* Bank Details */}
                    <div className="flex gap-4 text-[10px]">
                        <div className="w-1/3">
                            <h4 className="font-bold uppercase mb-1">Bank Details</h4>
                            <div className="border border-slate-300 p-2 bg-slate-50">
                                <div className="grid grid-cols-[80px_1fr] gap-y-1">
                                    <span className="text-slate-500">Account Name:</span>
                                    <span className="font-bold">{invoice.bankDetails.accountName}</span>
                                    <span className="text-slate-500">Account No.:</span>
                                    <span className="font-bold">{invoice.bankDetails.accountNumber}</span>
                                    <span className="text-slate-500">Bank Name:</span>
                                    <span className="font-bold">{invoice.bankDetails.bankName}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold uppercase mb-1">Notes</h4>
                            <div className="border border-slate-300 p-2 bg-slate-50 h-full">
                                {invoice.notes}
                            </div>
                        </div>
                    </div>

                    <div className="text-center text-[10px] text-slate-400 mt-4">
                        Generated by 365 Energy Tech Solutions Invoice System
                    </div>
                </div>
            </div>
        </div>
    );
};

