export interface InvoiceItem {
    id: string;
    description: string;
    code: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    vatRate: number; // Per item VAT rate if needed, or global? PDF has "% VAT" column, implying per item or display.
}

export interface BankDetails {
    accountName: string;
    accountNumber: string;
    bankName: string;
    sortCode?: string;
}

export interface InvoiceData {
    id: string;
    invoiceNumber: string;
    date: string; // Issue Date
    transactionLocation: string; // New field from PDF
    sender: {
        name: string;
        address: string;
        email: string;
        phone: string;
        rcNumber: string;
        website: string;
        logo?: string;
    };
    recipient: {
        name: string; // Customer
        address: string;
        email: string;
        phone?: string;
    };
    items: InvoiceItem[];
    currency: string;
    taxRate: number; // Global tax rate fallback or used for logic
    discountRate: number; // 5% in PDF
    notes: string;
    bankDetails: BankDetails;
}

export interface LetterData {
    recipientName: string;
    recipientAddress: string;
    date: string;
    subject: string;
    body: string;
    senderName: string;
    senderRole: string;
    signatureImage?: string; // Data URL or path
}

export const initialLetterData: LetterData = {
    recipientName: '',
    recipientAddress: '',
    date: new Date().toISOString().split('T')[0],
    subject: '',
    body: '',
    senderName: 'Sales Manager',
    senderRole: '365 Energy Tech Solutions Limited',
};

export const initialInvoiceData: InvoiceData = {
    id: crypto.randomUUID(),
    invoiceNumber: '081',
    date: '2025-06-25',
    transactionLocation: 'Chicken Republic Lekki Phase 1',
    sender: {
        name: '365 Energy Tech Solutions Limited',
        address: 'Standard Plaza, Block 12E, Plot 1 Admiralty Road, Lekki Phase 1, Lagos.\nKM 42 Lekki Epe Express Way, Opp. Oando Filling Station, Eputu, Ibeju Lekki Lagos.',
        email: 'info@365energytech.com',
        phone: '+2348083073070, +2348032742969',
        rcNumber: 'RC:1521827',
        website: 'www.365energytech.com',
    },
    recipient: {
        name: 'Food Concepts Limited',
        address: '2 Ikorodu Road, Jibowu Yaba\nLagos State',
        email: '',
    },
    items: [
        {
            id: crypto.randomUUID(),
            description: 'Materials (3/4" mild steel pipes, 3/4" elbows, sand, cement + pipe insulation materials)',
            code: 'MAT-001',
            quantity: 1,
            unit: 'Lot',
            unitPrice: 170000,
            vatRate: 0
        },
        {
            id: crypto.randomUUID(),
            description: "Bricklayer's labour cost",
            code: 'LAB-001',
            quantity: 1,
            unit: 'Lot',
            unitPrice: 45000,
            vatRate: 0
        },
        {
            id: crypto.randomUUID(),
            description: 'Re-positioning the tank (crane hire)',
            code: 'EQP-001',
            quantity: 1,
            unit: 'Lot',
            unitPrice: 170000,
            vatRate: 0
        },
        {
            id: crypto.randomUUID(),
            description: 'Re-installation cost for Piping and fittings',
            code: 'SVC-001',
            quantity: 1,
            unit: 'Lot',
            unitPrice: 160000,
            vatRate: 7.5
        },
        {
            id: crypto.randomUUID(),
            description: 'Additional barricading extension',
            code: 'MAT-002',
            quantity: 1,
            unit: 'Lot',
            unitPrice: 90000,
            vatRate: 0
        },
        {
            id: crypto.randomUUID(),
            description: 'Transport',
            code: 'LOG-001',
            quantity: 1,
            unit: 'Lot',
            unitPrice: 15000,
            vatRate: 0
        }
    ],
    currency: 'NGN',
    taxRate: 0, // Using per-item VAT
    discountRate: 0,
    notes: 'DAP (Delivered at Place)',
    bankDetails: {
        accountName: '365 Energy Tech Solutions Limited',
        accountNumber: '045 303 7298',
        bankName: 'Guaranty Trust Bank',
    },
};
