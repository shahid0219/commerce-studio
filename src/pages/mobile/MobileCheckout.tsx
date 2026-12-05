import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MobileShell } from '../../components/MobileShell'
import { useCart } from '../../lib/cart'
import { formatPrice } from '../../lib/hooks'

const deliveries = [
  { key: 'express', label: 'Express · 1–2 days', price: 0 },
  { key: 'sameday', label: 'Same day · by 7 PM', price: 99 },
]

const payments = ['Card', 'Apple Pay', 'Shop Pay']

export default function MobileCheckout() {
  const { lines, subtotal } = useCart()
  const [delivery, setDelivery] = useState('express')
  const [payment, setPayment] = useState('Card')
  const deliveryFee = deliveries.find((option) => option.key === delivery)?.price ?? 0
  const total = subtotal + deliveryFee
  const navigate = useNavigate()

  return (
    <MobileShell title="Checkout" back="/mobile/bag">
      <form onSubmit={(event) => event.preventDefault()} className="flex flex-col gap-3 px-4 pt-4">
        <section className="surface flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Contact</h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">01</span>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">Email</span>
            <input type="email" defaultValue="elena.rostova@studio.co" className="field-square" required />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">Full name</span>
            <input type="text" defaultValue="Elena Rostova" className="field-square" required />
          </label>
        </section>

        <section className="surface flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Shipping</h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">02</span>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">Street address / House/building</span>
            <input type="text" defaultValue="123 MG Road, Apt 4B" className="field-square" required />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">City</span>
              <input type="text" defaultValue="Bangalore" className="field-square" required />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">State</span>
              <select className="select-field w-full" defaultValue="KA">
                <option value="AN">Andaman and Nicobar Islands</option>
                <option value="AP">Andhra Pradesh</option>
                <option value="AR">Arunachal Pradesh</option>
                <option value="AS">Assam</option>
                <option value="BR">Bihar</option>
                <option value="CT">Chandigarh</option>
                <option value="GA">Goa</option>
                <option value="GJ">Gujarat</option>
                <option value="HR">Haryana</option>
                <option value="JH">Jharkhand</option>
                <option value="KA">Karnataka</option>
                <option value="KL">Kerala</option>
                <option value="MP">Madhya Pradesh</option>
                <option value="MH">Maharashtra</option>
                <option value="MN">Manipur</option>
                <option value="ME">Meghalaya</option>
                <option value="MZ">Mizoram</option>
                <option value="NL">Nagaland</option>
                <option value="OD">Odisha</option>
                <option value="PB">Punjab</option>
                <option value="RJ">Rajasthan</option>
                <option value="SK">Sikkim</option>
                <option value="TN">Tamil Nadu</option>
                <option value="TG">Telangana</option>
                <option value="TR">Tripura</option>
                <option value="UP">Uttar Pradesh</option>
                <option value="UT">Uttarakhand</option>
                <option value="WB">West Bengal</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">PIN Code</span>
              <input type="text" pattern="[0-9]{6}" defaultValue="560001" className="field-square font-mono" />
            </label>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            {deliveries.map((option) => {
              const active = delivery === option.key
              return (
                <label
                  key={option.key}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-DEFAULT border-2 p-3 transition-colors ${
                    active
                      ? 'border-light-primary bg-light-surface-container-low'
                      : 'border-light-outline-variant'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="mobile-delivery"
                      checked={active}
                      onChange={() => setDelivery(option.key)}
                      className="text-light-primary focus:ring-light-primary"
                    />
                    <span className="font-label text-label-md text-light-on-surface">{option.label}</span>
                  </span>
                  <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                    {option.price === 0 ? 'Free' : formatPrice(option.price)}
                  </span>
                </label>
              )
            })}
          </div>
        </section>

        <section className="surface flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Payment</h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">03</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {payments.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setPayment(option)}
                aria-pressed={payment === option}
                className={`chip ${payment === option ? 'chip-active' : 'chip-idle'}`}
              >
                {option}
              </button>
            ))}
          </div>
          {payment === 'Card' ? (
            <div className="flex animate-fade-in flex-col gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface-variant">Card number</span>
                <input
                  type="text"
                  defaultValue="4242 •••• •••• 4242"
                  inputMode="numeric"
                  className="field-square font-mono"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">Expiry</span>
                  <input type="text" defaultValue="09 / 28" className="field-square font-mono" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">CVC</span>
                  <input type="text" defaultValue="842" className="field-square font-mono" />
                </label>
              </div>
            </div>
          ) : (
            <p className="animate-fade-in font-body text-body-sm text-light-on-surface-variant">
              {payment} confirmation opens in the provider sheet. This preview never captures payment
              details.
            </p>
          )}
        </section>

        <section className="surface flex flex-col gap-2 p-4">
          <h2 className="font-headline text-headline-sm text-light-on-surface">Summary</h2>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {lines.length} {lines.length === 1 ? 'item' : 'items'}
            </span>
            <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
              {formatPrice(subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-sm text-light-on-surface-variant">Delivery</span>
            <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
              {deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}
            </span>
          </div>
          <p className="mt-1 border-t border-light-outline-variant pt-2 font-body text-body-sm text-light-on-surface-variant">
            Demo checkout — no payment is captured.{' '}
            <Link to="/mobile/bag" className="link-underline text-light-primary">
              Edit bag
            </Link>
          </p>
        </section>

        <div className="-mx-4 mt-1 border-t border-light-outline-variant bg-light-surface px-4 py-4">
          <button type="button" onClick={() => navigate('/mobile/orders')} className="btn-primary btn-lg w-full">
            Place Order · {formatPrice(total)}
          </button>
        </div>
      </form>
    </MobileShell>
  )
}
