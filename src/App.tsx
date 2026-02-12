import { useInvoice } from './hooks/useInvoice'
import { useLetter } from './hooks/useLetter'
import { InvoiceForm } from './features/invoice/InvoiceForm'
import { InvoicePreview } from './features/invoice/InvoicePreview'
import { LetterForm } from './features/letter/LetterForm'
import { LetterPreview } from './features/letter/LetterPreview'
import { Button } from './components/ui/Button'
import { Printer, Download, FileText, Mail } from 'lucide-react'
import { useReactToPrint } from 'react-to-print'
import { useRef, useState } from 'react'
import { cn } from './lib/utils'
// @ts-ignore
import html2pdf from 'html2pdf.js'

function App() {
    const [activeTab, setActiveTab] = useState<'invoice' | 'letter'>('invoice')
    const invoiceData = useInvoice()
    const letterData = useLetter()
    const componentRef = useRef<HTMLDivElement>(null)

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: activeTab === 'invoice'
            ? `Invoice-${invoiceData.invoice.invoiceNumber}`
            : `Letter-${letterData.letter.recipientName.replace(/\s+/g, '-')}-${letterData.letter.date}`,
    })

    const handleDownload = () => {
        const element = componentRef.current;
        if (!element) return;

        const filename = activeTab === 'invoice'
            ? `Invoice-${invoiceData.invoice.invoiceNumber}.pdf`
            : `Letter-${letterData.letter.recipientName.replace(/\s+/g, '-')}-${letterData.letter.date}.pdf`;

        const opt = {
            margin: 0,
            filename: filename,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, logging: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // @ts-ignore
        html2pdf().set(opt).from(element).save();
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            <div className="max-w-[1600px] mx-auto p-4 md:p-8">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            {activeTab === 'invoice' ? 'Invoice Generator' : 'Letter Generator'}
                        </h1>
                        <p className="text-slate-500 mt-1">
                            {activeTab === 'invoice' ? 'Create and manage professional invoices.' : 'Create official letters with company letterhead.'}
                        </p>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-200 p-1 rounded-lg">
                        <button
                            onClick={() => setActiveTab('invoice')}
                            className={cn(
                                "flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all",
                                activeTab === 'invoice' ? "bg-white shadow text-slate-900" : "text-slate-600 hover:text-slate-900"
                            )}
                        >
                            <FileText className="h-4 w-4 mr-2" /> Invoice
                        </button>
                        <button
                            onClick={() => setActiveTab('letter')}
                            className={cn(
                                "flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all",
                                activeTab === 'letter' ? "bg-white shadow text-slate-900" : "text-slate-600 hover:text-slate-900"
                            )}
                        >
                            <Mail className="h-4 w-4 mr-2" /> Letter
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button variant="outline" onClick={() => handlePrint()}>
                            <Printer className="h-4 w-4 mr-2" /> Print
                        </Button>
                        <Button variant="primary" onClick={handleDownload}>
                            <Download className="h-4 w-4 mr-2" /> Download PDF
                        </Button>
                    </div>
                </header>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Left Column: Editor */}
                    <div className="w-full lg:w-1/2 xl:w-5/12">
                        {activeTab === 'invoice' ? (
                            <InvoiceForm data={invoiceData} />
                        ) : (
                            <LetterForm data={letterData} />
                        )}
                    </div>

                    {/* Right Column: Preview (Sticky) */}
                    <div className="hidden lg:block w-full lg:w-1/2 xl:w-7/12 sticky top-8">
                        <div className="bg-slate-200/50 p-4 rounded-xl border border-slate-200/60 overflow-hidden">
                            <div ref={componentRef}>
                                {activeTab === 'invoice' ? (
                                    <InvoicePreview data={invoiceData} />
                                ) : (
                                    <LetterPreview data={letterData} />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Mobile Preview (Below editor) */}
                    <div className="block lg:hidden w-full mt-8">
                        <h3 className="text-lg font-bold mb-4">Preview</h3>
                        <div className="bg-slate-200/50 p-4 rounded-xl border border-slate-200/60 overflow-hidden overflow-x-auto">
                            <div className="min-w-[800px]">
                                <div ref={componentRef}>
                                    {activeTab === 'invoice' ? (
                                        <InvoicePreview data={invoiceData} />
                                    ) : (
                                        <LetterPreview data={letterData} />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App
