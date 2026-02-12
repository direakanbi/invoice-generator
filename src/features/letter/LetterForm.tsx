import React, { useRef } from 'react';
import { useLetter } from '../../hooks/useLetter';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import SignatureCanvas from 'react-signature-canvas';

interface LetterFormProps {
    data: ReturnType<typeof useLetter>;
}

export const LetterForm: React.FC<LetterFormProps> = ({ data }) => {
    const { letter, updateLetter } = data;
    const fileInputRef = useRef<HTMLInputElement>(null);
    const sigCanvas = useRef<SignatureCanvas>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateLetter('signatureImage', reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-8 p-6 bg-card rounded-xl border shadow-sm">
            <h3 className="text-lg font-semibold tracking-tight">Letter Details</h3>

            {/* Recipient */}
            <div className="space-y-4">
                <Input
                    label="Date"
                    type="date"
                    value={letter.date}
                    onChange={(e) => updateLetter('date', e.target.value)}
                />
                <Input
                    label="Recipient Name"
                    value={letter.recipientName}
                    onChange={(e) => updateLetter('recipientName', e.target.value)}
                    placeholder="e.g. The Managing Director"
                />
                <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Recipient Address</label>
                    <textarea
                        className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-24 resize-none"
                        value={letter.recipientAddress}
                        onChange={(e) => updateLetter('recipientAddress', e.target.value)}
                        placeholder="Address Line 1&#10;Address Line 2"
                    />
                </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
                <Input
                    label="Subject"
                    value={letter.subject}
                    onChange={(e) => updateLetter('subject', e.target.value)}
                    placeholder="e.g. LETTER OF INTRODUCTION"
                />

                <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Body</label>
                    <textarea
                        className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-[300px] resize-none"
                        value={letter.body}
                        onChange={(e) => updateLetter('body', e.target.value)}
                        placeholder="Dear Sir/Ma,..."
                    />
                </div>
            </div>

            {/* Signature */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold tracking-tight">Signature</h3>
                <Input
                    label="Sender Name"
                    value={letter.senderName}
                    onChange={(e) => updateLetter('senderName', e.target.value)}
                />
                <Input
                    label="Sender Role"
                    value={letter.senderRole}
                    onChange={(e) => updateLetter('senderRole', e.target.value)}
                />
                <div className="space-y-4 border rounded-lg p-4 bg-slate-50/50">
                    <label className="text-sm font-medium uppercase tracking-wider block">Signature Options</label>

                    {/* Method 1: Upload */}
                    <div className="space-y-2">
                        <span className="text-xs text-muted-foreground font-medium">Option 1: Upload Image</span>
                        <div className="flex gap-2 items-center">
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                                className="flex w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>
                    </div>

                    <div className="relative flex items-center py-2">
                        <div className="flex-grow border-t border-slate-200"></div>
                        <span className="flex-shrink-0 mx-4 text-xs text-slate-400 font-medium">OR DRAW</span>
                        <div className="flex-grow border-t border-slate-200"></div>
                    </div>

                    {/* Method 2: Draw */}
                    <div className="space-y-2">
                        <span className="text-xs text-muted-foreground font-medium">Option 2: Draw Signature</span>
                        <div className="border border-slate-300 bg-white rounded-md overflow-hidden cursor-crosshair">
                            <SignatureCanvas
                                ref={sigCanvas}
                                canvasProps={{
                                    className: "w-full h-40",
                                    style: { width: '100%', height: '160px' }
                                }}
                                backgroundColor="rgba(255,255,255,1)"
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                onClick={() => sigCanvas.current?.clear()}
                                className="h-8 text-xs"
                            >
                                Clear Pad
                            </Button>
                            <Button
                                variant="primary"
                                onClick={() => {
                                    if (sigCanvas.current && !sigCanvas.current.isEmpty()) {
                                        updateLetter('signatureImage', sigCanvas.current.toDataURL());
                                        // Clear file input if drawing is used
                                        if (fileInputRef.current) fileInputRef.current.value = '';
                                    }
                                }}
                                className="h-8 text-xs"
                            >
                                Use Drawing
                            </Button>
                        </div>
                    </div>

                    {letter.signatureImage && (
                        <div className="mt-4 pt-4 border-t border-slate-200">
                            <span className="text-xs text-green-600 font-bold block mb-2">✓ CURRENT SIGNATURE PREVIEW</span>
                            <div className="relative w-48 h-24 border rounded bg-white shadow-sm overflow-hidden">
                                <img src={letter.signatureImage} alt="Signature Preview" className="w-full h-full object-contain" />
                                <button
                                    onClick={() => {
                                        updateLetter('signatureImage', undefined);
                                        if (fileInputRef.current) fileInputRef.current.value = '';
                                        sigCanvas.current?.clear();
                                    }}
                                    className="absolute top-1 right-1 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg p-1 transition-colors"
                                    title="Remove Signature"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 18 18" /></svg>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
