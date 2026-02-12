import React from 'react';
import { useInvoice } from '../../hooks/useInvoice';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Plus, Trash2 } from 'lucide-react';

interface InvoiceFormProps {
    data: ReturnType<typeof useInvoice>;
}

export const InvoiceForm: React.FC<InvoiceFormProps> = ({ data }) => {
    const { invoice, updateSender, updateRecipient, updateDetails, updateBankDetails, addItem, updateItem, removeItem } = data;

    return (
        <div className="space-y-8 p-6 bg-card rounded-xl border shadow-sm">
            {/* Header / Invoice Metadata */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold tracking-tight">Invoice Details</h3>
                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="Invoice Number"
                        value={invoice.invoiceNumber}
                        onChange={(e) => updateDetails('invoiceNumber', e.target.value)}
                    />
                    <Input
                        label="Issue Date"
                        type="date"
                        value={invoice.date}
                        onChange={(e) => updateDetails('date', e.target.value)} // Note: Type date format YYYY-MM-DD matches default state
                    />
                    <Input
                        label="Transaction Location"
                        value={invoice.transactionLocation}
                        onChange={(e) => updateDetails('transactionLocation', e.target.value)}
                        placeholder="e.g. Chicken Republic Lekki Phase 1"
                    />
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Currency</label>
                        <select
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            value={invoice.currency}
                            onChange={(e) => updateDetails('currency', e.target.value)}
                        >
                            <option value="NGN">Naira (NGN)</option>
                            <option value="USD">Dollar (USD)</option>
                            <option value="EUR">Euro (EUR)</option>
                            <option value="GBP">Pound (GBP)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Seller (From) */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold tracking-tight">From (Seller)</h3>
                <div className="space-y-3">
                    <Input
                        label="Company Name"
                        value={invoice.sender.name}
                        onChange={(e) => updateSender('name', e.target.value)}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="RC Number"
                            value={invoice.sender.rcNumber}
                            onChange={(e) => updateSender('rcNumber', e.target.value)}
                        />
                        <Input
                            label="Phone"
                            value={invoice.sender.phone}
                            onChange={(e) => updateSender('phone', e.target.value)}
                        />
                    </div>

                    <Input
                        label="Email"
                        value={invoice.sender.email}
                        onChange={(e) => updateSender('email', e.target.value)}
                    />
                    <Input
                        label="Website"
                        value={invoice.sender.website}
                        onChange={(e) => updateSender('website', e.target.value)}
                    />
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Address</label>
                        <textarea
                            className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-20 resize-none"
                            value={invoice.sender.address}
                            onChange={(e) => updateSender('address', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Buyer (To) */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold tracking-tight">To (Buyer)</h3>
                <div className="space-y-3">
                    <Input
                        label="Client Name"
                        value={invoice.recipient.name}
                        onChange={(e) => updateRecipient('name', e.target.value)}
                    />
                    <Input
                        label="Client Email"
                        value={invoice.recipient.email}
                        onChange={(e) => updateRecipient('email', e.target.value)}
                    />
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Client Address</label>
                        <textarea
                            className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-20 resize-none"
                            value={invoice.recipient.address}
                            onChange={(e) => updateRecipient('address', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Items */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold tracking-tight">Items</h3>
                </div>
                <div className="space-y-4">
                    {invoice.items.map((item) => (
                        <div key={item.id} className="group relative p-4 rounded-lg border bg-background/50 hover:bg-background transition-colors space-y-3">
                            <div className="flex justify-between items-start gap-3">
                                <div className="flex-1 space-y-2">
                                    <Input
                                        placeholder="Description"
                                        label="Description"
                                        value={item.description}
                                        onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                    />
                                </div>
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="text-muted-foreground hover:text-destructive transition-colors p-1 mt-6"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                            <div className="grid grid-cols-12 gap-3">
                                <div className="col-span-3">
                                    <Input
                                        placeholder="Code"
                                        label="Code"
                                        value={item.code}
                                        onChange={(e) => updateItem(item.id, 'code', e.target.value)}
                                    />
                                </div>
                                <div className="col-span-2">
                                    <Input
                                        type="number"
                                        placeholder="Qty"
                                        label="Qty"
                                        value={item.quantity}
                                        onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                                    />
                                </div>
                                <div className="col-span-2">
                                    <Input
                                        placeholder="Unit"
                                        label="Unit"
                                        value={item.unit}
                                        onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                                    />
                                </div>
                                <div className="col-span-3">
                                    <Input
                                        type="number"
                                        placeholder="Price"
                                        label="Price"
                                        value={item.unitPrice}
                                        onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                                    />
                                </div>
                                <div className="col-span-2">
                                    <Input
                                        type="number"
                                        placeholder="%"
                                        label="VAT %"
                                        value={item.vatRate}
                                        onChange={(e) => updateItem(item.id, 'vatRate', parseFloat(e.target.value) || 0)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <Button size="sm" variant="outline" className="w-full border-dashed" onClick={addItem}>
                    <Plus className="h-4 w-4 mr-2" /> Add Item
                </Button>
            </div>

            {/* Financial Config (Tax/Discount) */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold tracking-tight">Financial Settings</h3>
                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="Global Tax Rate (%)"
                        type="number"
                        value={invoice.taxRate}
                        onChange={(e) => updateDetails('taxRate', parseFloat(e.target.value) || 0)}
                    />
                    <Input
                        label="Global Discount Rate (%)"
                        type="number"
                        value={invoice.discountRate}
                        onChange={(e) => updateDetails('discountRate', parseFloat(e.target.value) || 0)}
                    />
                </div>
            </div>

            {/* Bank Details */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold tracking-tight">Bank Details</h3>
                <div className="space-y-3">
                    <Input
                        label="Account Name"
                        value={invoice.bankDetails?.accountName}
                        onChange={(e) => updateBankDetails('accountName', e.target.value)}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Account Number"
                            value={invoice.bankDetails?.accountNumber}
                            onChange={(e) => updateBankDetails('accountNumber', e.target.value)}
                        />
                        <Input
                            label="Bank Name"
                            value={invoice.bankDetails?.bankName}
                            onChange={(e) => updateBankDetails('bankName', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
                <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Notes</label>
                    <textarea
                        className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-24 resize-none"
                        value={invoice.notes}
                        onChange={(e) => updateDetails('notes', e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
};
