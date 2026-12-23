import { useState } from 'react'

import { Copy, Check } from 'lucide-react'

function HexField({ label, value }) {
    const [copyStatus, setCopyStatus] = useState('idle')

    async function copyValue() {
        try {
            await navigator.clipboard.writeText(value)
            setCopyStatus('copied')
        } catch {
            setCopyStatus('failed')
        }
    }

    return (
        <div>
            <span className="text-sm font-medium text-slate-600">{label}</span>

            <div
                className="mt-2 flex items-center gap-3 rounded-xl bg-background p-3"
            >
                <code
                    className="min-w-0 flex-1 break-all text-sm text-slate-800"
                >
                    {value}
                </code>

                <button
                    type="button"
                    onClick={copyValue}
                    aria-label={'Copy ' + label}
                    className="shrink-0 text-slate-600 hover:text-slate-900"
                >
                    {copyStatus === 'copied' ? <Check size={18} /> : <Copy size={18} />}
                </button>
            </div>

            {copyStatus === 'failed' && (
                <p className="mt-1 text-sm text-amber-800">Select and copy the value manually.</p>
            )}
        </div>
    )
}

export default function FairnessPanel({ hmac, secretKey }) {
    return (
        <section
            aria-label="Round verification"
            className="space-y-3 panel p-4 sm:p-5"
        >
            <HexField label="HMAC-SHA-256" value={hmac} />
            {secretKey && <HexField label="Secret key (hex)" value={secretKey} />}
        </section>
    )
}
