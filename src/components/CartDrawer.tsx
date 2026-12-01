import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2, CreditCard } from 'lucide-react';
import { CartItem, Lang } from '../types';
import { uiText } from '../i18n/translations';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  cart: CartItem[];
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  onOrderSuccess: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  lang,
  cart,
  updateQty,
  removeItem,
  clearCart,
  onOrderSuccess,
}) => {
  const t = uiText[lang];
  const [step, setStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!open) return null;

  const total = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          address,
          cardLast4: cardNumber.replace(/\D/g, '').slice(-4) || '4242',
          items: cart.map((c) => ({
            id: c.product.id,
            title: c.product.title.az,
            qty: c.qty,
            price: c.product.price,
          })),
        }),
      });
      const json = await res.json();
      if (json.ok) {
        setOrderId(json.order.id);
        clearCart();
        onOrderSuccess();
        setStep('done');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-elevated">
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#C63337]" />
            <h3 className="text-base font-bold text-zinc-900">{t.cartTitle}</h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setStep('cart');
              onClose();
            }}
            className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {step === 'done' ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="mt-4 text-lg font-bold text-zinc-900">
                {lang === 'az'
                  ? 'Sifarişiniz qəbul olundu!'
                  : lang === 'en'
                  ? 'Order Confirmed!'
                  : 'Ваш заказ принят!'}
              </h4>
              <p className="mt-2 text-sm text-zinc-600">
                {lang === 'az'
                  ? `Sifariş nömrəsi: ${orderId}. Əməkdaşımız çatdırılma üçün sizinlə əlaqə saxlayacaq.`
                  : `Order ID: ${orderId}. Thank you for supporting Umid Yeri’s young artisans.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  onClose();
                }}
                className="mt-6 rounded-xl bg-[#C63337] px-6 py-2.5 text-sm font-semibold text-white"
              >
                OK
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center text-sm text-zinc-500">
              {lang === 'az'
                ? 'Səbətiniz hazırda boşdur. Uşaqların əl işləri ilə mağaza bölməsində tanış ola bilərsiniz.'
                : lang === 'en'
                ? 'Your cart is currently empty.'
                : 'Ваша корзина пока пуста.'}
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-4">
              {cart.map(({ product, qty }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-xl border border-zinc-200 p-3"
                >
                  <img
                    src={product.image}
                    alt={product.title[lang]}
                    className="h-20 w-20 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="line-clamp-2 text-xs font-semibold text-zinc-900">
                      {product.title[lang]}
                    </h4>
                    <p className="mt-0.5 text-xs font-bold text-[#C63337]">{product.price} ₼</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-zinc-200">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, -1)}
                          className="p-1 text-zinc-600 hover:text-zinc-900"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, 1)}
                          className="p-1 text-zinc-600 hover:text-zinc-900"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="text-zinc-400 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="shop-checkout-form" onSubmit={handleCheckout} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-zinc-700">
                  {t.donorName} *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm focus:border-[#C63337] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700">Telefon *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+994 50 000 00 00"
                  className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm focus:border-[#C63337] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700">
                  Çatdırılma ünvanı *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Bakı şəhəri, küçə və mənzil"
                  className="mt-1 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm focus:border-[#C63337] focus:outline-none"
                />
              </div>
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
                  <CreditCard className="h-4 w-4 text-[#C63337]" />
                  <span>Kartla təhlükəsiz ödəniş</span>
                </div>
                <input
                  type="text"
                  required
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(
                      e.target.value
                        .replace(/\D/g, '')
                        .slice(0, 16)
                        .replace(/(\d{4})(?=\d)/g, '$1 ')
                    )
                  }
                  placeholder="0000 0000 0000 0000"
                  className="mt-2 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-sm focus:border-[#C63337] focus:outline-none"
                />
              </div>
            </form>
          )}
        </div>

        {cart.length > 0 && step !== 'done' && (
          <div className="border-t border-zinc-200 p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-zinc-600">Yekun məbləğ:</span>
              <span className="text-lg font-bold text-zinc-900">{total} AZN</span>
            </div>
            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full rounded-xl bg-[#C63337] py-3 text-sm font-semibold text-white hover:bg-[#A8262A]"
              >
                {t.checkoutBtn}
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="rounded-xl border border-zinc-200 px-4 py-3 text-xs font-semibold text-zinc-700"
                >
                  Geri
                </button>
                <button
                  type="submit"
                  form="shop-checkout-form"
                  disabled={submitting}
                  className="flex-1 rounded-xl bg-[#C63337] py-3 text-sm font-semibold text-white hover:bg-[#A8262A]"
                >
                  {submitting ? '...' : `Ödənişi təsdiqlə (${total} ₼)`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
