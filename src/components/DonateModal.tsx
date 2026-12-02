import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, CreditCard, Heart, Building2 } from 'lucide-react';
import { Lang } from '../types';
import { uiText } from '../i18n/translations';

interface DonateModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onSuccess: () => void;
}

const PRESET_AMOUNTS = [10, 25, 50, 100, 250];

export const DonateModal: React.FC<DonateModalProps> = ({ open, onClose, lang, onSuccess }) => {
  const t = uiText[lang];
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once');
  const [amount, setAmount] = useState<number>(50);
  const [customVal, setCustomVal] = useState<string>('');
  const [donorName, setDonorName] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [purpose, setPurpose] = useState(t.purposeGeneral);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{
    id: string;
    donorName: string;
    amount: number;
    frequency: string;
    purpose: string;
    createdAt: string;
  } | null>(null);

  if (!open) return null;

  const finalAmount = customVal ? Math.max(1, Number(customVal)) : amount;

  const formatCard = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/donate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName,
          anonymous,
          amount: finalAmount,
          frequency,
          purpose,
          cardLast4: cardNumber.replace(/\s/g, '').slice(-4) || '5103',
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setReceipt(json.receipt);
        onSuccess();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setReceipt(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-elevated sm:p-7">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Bağla"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
        >
          <X className="h-4 w-4" />
        </button>

        {receipt ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-zinc-900">
              {lang === 'az'
                ? 'İanəniz üçün ürəkdən təşəkkür edirik!'
                : lang === 'en'
                ? 'Thank you sincerely for your gift!'
                : 'Сердечно благодарим за вашу поддержку!'}
            </h3>
            <p className="mt-1.5 text-sm text-zinc-600">
              {lang === 'az'
                ? 'Əməliyyat rəsmi ianə reyestrinə daxil edildi və aylıq şəffaflıq hesabatında əks olunacaq.'
                : lang === 'en'
                ? 'Your contribution is recorded in our public donation ledger.'
                : 'Платёж внесён в прозрачный реестр пожертвований.'}
            </p>

            <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-500">Qəbz №:</span>
                <span className="font-mono font-semibold text-zinc-900">{receipt.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">İanəçi:</span>
                <span className="font-medium text-zinc-900">{receipt.donorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Məbləğ:</span>
                <span className="font-bold text-[#C63337]">
                  {receipt.amount} AZN ({receipt.frequency === 'monthly' ? t.donateMonthly : t.donateOnce})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Təyinat:</span>
                <span className="font-medium text-zinc-800">{receipt.purpose}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Tarix:</span>
                <span className="text-zinc-700">{receipt.createdAt}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full rounded-xl bg-[#C63337] py-3 text-sm font-semibold text-white hover:bg-[#A8262A]"
            >
              {lang === 'az' ? 'Bağla' : lang === 'en' ? 'Done' : 'Закрыть'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCF2F2] text-[#C63337]">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900">{t.donateModalTitle}</h3>
                <p className="text-xs text-zinc-500">“Ümid Yeri” Xeyriyyə Cəmiyyəti İB</p>
              </div>
            </div>

            {/* Frequency Toggle */}
            <div className="mt-5 grid grid-cols-2 rounded-xl border border-zinc-200 bg-zinc-50 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setFrequency('once')}
                className={`rounded-lg py-2 transition-colors ${
                  frequency === 'once' ? 'bg-white text-zinc-900 shadow-subtle' : 'text-zinc-500'
                }`}
              >
                {t.donateOnce}
              </button>
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                className={`rounded-lg py-2 transition-colors ${
                  frequency === 'monthly'
                    ? 'bg-[#C63337] text-white shadow-subtle'
                    : 'text-zinc-500'
                }`}
              >
                {t.donateMonthly}
              </button>
            </div>

            {/* Preset Amounts */}
            <div className="mt-4">
              <label className="block text-xs font-semibold text-zinc-700">{t.selectAmount}</label>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {PRESET_AMOUNTS.map((val) => {
                  const active = !customVal && amount === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setAmount(val);
                        setCustomVal('');
                      }}
                      className={`rounded-xl border py-2.5 text-sm font-bold transition-colors ${
                        active
                          ? 'border-[#C63337] bg-[#FCF2F2] text-[#C63337]'
                          : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300'
                      }`}
                    >
                      {val} ₼
                    </button>
                  );
                })}
              </div>
              <input
                type="number"
                min="1"
                value={customVal}
                onChange={(e) => setCustomVal(e.target.value)}
                placeholder={t.customAmount}
                className="mt-2.5 w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm focus:border-[#C63337] focus:outline-none"
              />
            </div>

            {/* Purpose */}
            <div className="mt-4">
              <label className="block text-xs font-semibold text-zinc-700">{t.donatePurpose}</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 focus:border-[#C63337] focus:outline-none"
              >
                <option value={t.purposeGeneral}>{t.purposeGeneral}</option>
                <option value={t.purposeEducation}>{t.purposeEducation}</option>
                <option value={t.purposePsych}>{t.purposePsych}</option>
                <option value={t.purposeWorkshop}>{t.purposeWorkshop}</option>
              </select>
            </div>

            {/* Donor Info */}
            <div className="mt-4">
              <input
                type="text"
                disabled={anonymous}
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder={t.donorName}
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm disabled:bg-zinc-100 focus:border-[#C63337] focus:outline-none"
              />
              <label className="mt-2 flex items-center gap-2 text-xs text-zinc-600">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="rounded border-zinc-300 text-[#C63337] focus:ring-[#C63337]"
                />
                <span>{t.donateAnonymous}</span>
              </label>
            </div>

            {/* Bank Card Form */}
            <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-700">
                <span className="inline-flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-[#C63337]" />
                  <span>Visa / Mastercard / ABB / Kapital Bank</span>
                </span>
                <span className="text-[11px] font-medium text-emerald-700">3D Secure</span>
              </div>
              <input
                type="text"
                required
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCard(e.target.value))}
                placeholder="0000 0000 0000 0000"
                className="mt-2.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-sm focus:border-[#C63337] focus:outline-none"
              />
              <div className="mt-2 grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  placeholder="AA / İİ (MM/YY)"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-sm focus:border-[#C63337] focus:outline-none"
                />
                <input
                  type="password"
                  required
                  maxLength={3}
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  placeholder="CVV"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-sm focus:border-[#C63337] focus:outline-none"
                />
              </div>
            </div>

            {/* Direct Bank Requisite Note */}
            <div className="mt-3 flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2 text-[11px] text-zinc-600">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-zinc-400" />
                <span>Birbaşa kart rekviziti (Kapital / ABB):</span>
              </span>
              <span className="font-mono font-semibold text-zinc-800">5103 0714 6880 0426</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 w-full rounded-xl bg-[#C63337] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#A8262A] disabled:opacity-60 transition-colors"
            >
              {submitting ? '...' : `${t.completeDonation} — ${finalAmount} ₼`}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-zinc-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span>{t.secureSslNote}</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
