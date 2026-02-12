import React from 'react';
import { useLetter } from '../../hooks/useLetter';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';

interface LetterPreviewProps {
    data: ReturnType<typeof useLetter>;
    className?: string;
}

export const LetterPreview: React.FC<LetterPreviewProps> = ({ data, className }) => {
    const { letter } = data;

    const formatDate = (dateString: string) => {
        try {
            return format(new Date(dateString), 'do MMMM, yyyy');
        } catch {
            return dateString;
        }
    };

    return (
        <div className={cn("bg-white text-black shadow-2xl print:shadow-none print:w-full text-sm font-sans relative", className)} style={{ minHeight: '297mm' }}>
            <div className="absolute bottom-0 left-0 w-full p-8 pb-8 print:fixed print:bottom-0 bg-white">
                <div className="text-[10px] leading-tight text-slate-700 border-t border-slate-300 pt-2">
                    <p className="font-bold">365 Energy Tech Solutions Limited</p>
                    <p>Address 1: Plot 1233, Bishop Oluwole Str. VI, Lagos State.</p>
                    <p>Address 2: Lennox House,No 2, Admiralty Way, 3rd Floor, Lekki Phase 1, Lagos</p>
                    <p>Email: info@365energytechsolutions.com</p>
                    <p>Website: www.365energytechsolutions.com</p>
                    <p>Call: 08021256606; 08021294976</p>
                </div>
            </div>

            <table className="w-full">
                {/* Header - Repeats on every page */}
                <thead className="print:table-header-group">
                    <tr>
                        <td className="p-8 pb-4">
                            <div className="flex justify-end">
                                <img
                                    src="/Letterheading.png"
                                    alt="365 Energy Letterhead"
                                    className="w-48 h-auto object-contain"
                                />
                            </div>
                        </td>
                    </tr>
                </thead>

                {/* Footer Spacer - Repeats on every page to prevent overlap */}
                <tfoot className="print:table-footer-group">
                    <tr>
                        <td className="h-32"></td>
                    </tr>
                </tfoot>

                {/* Body Content */}
                <tbody>
                    <tr>
                        <td className="px-12 py-4 align-top">
                            {/* Date */}
                            <div className="mb-8 font-semibold">
                                {formatDate(letter.date)}
                            </div>

                            {/* Recipient */}
                            <div className="mb-8">
                                <div className="font-bold mb-1">{letter.recipientName}</div>
                                <div className="whitespace-pre-line">{letter.recipientAddress}</div>
                            </div>

                            {/* Subject */}
                            <div className="mb-8 text-center uppercase">
                                <h2 className="font-bold underline text-xl">{letter.subject}</h2>
                            </div>

                            {/* Body */}
                            <div className="mb-12 whitespace-pre-wrap leading-relaxed text-justify">
                                {letter.body}
                            </div>

                            {/* Sign-off */}
                            <div className="mt-auto mb-12">
                                <p className="mb-4">Yours faithfully,</p>
                                <p className="font-bold mb-2">For: 365 Energy Tech Solutions Limited</p>

                                <div className="h-20 mb-2 relative">
                                    {letter.signatureImage ? (
                                        <img src={letter.signatureImage} alt="Signature" className="h-full object-contain object-left" />
                                    ) : (
                                        <div className="h-full w-48 border-b border-dashed border-slate-300"></div>
                                    )}
                                </div>

                                <p className="font-bold uppercase">{letter.senderName}</p>
                                <p className="text-slate-600">{letter.senderRole}</p>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};
