import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { StorefrontShell } from '../../components/StorefrontShell'
import { useCart } from '../../lib/cart'
import { formatPrice } from '../../lib/hooks'

type Delivery = 'express' | 'sameday'
type Payment = 'card' | 'apple' | 'shop'

const deliveryOptions: { key: Delivery; title: string; note: string; price: number }[] = [
  { key: 'express', title: 'Express Courier', note: '1–2 business days', price: 0 },
  { key: 'sameday', title: 'Same-Day Local', note: 'Arrives today by 7 PM', price: 18 },
]

const payments: { key: Payment; label: string }[] = [
  { key: 'card', label: 'Credit Card' },
  { key: 'apple', label: 'Apple Pay' },
  { key: 'shop', label: 'Shop Pay' },
]

function StepHeading({ step, title }: { step: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-light-surface-container-low font-mono text-mono-sm text-light-primary">
        {step}
      </span>
      <h2 className="font-headline text-headline-sm text-light-on-surface">{title}</h2>
    </div>
  )
}

export default function Checkout() {
  const { lines, subtotal } = useCart()
  const [delivery, setDelivery] = useState<Delivery>('express')
  const [payment, setPayment] = useState<Payment>('card')
  const navigate = useNavigate()

  const deliveryFee = deliveryOptions.find((option) => option.key === delivery)?.price ?? 0
  const total = subtotal + deliveryFee

  return (
    <StorefrontShell variant="sections">
      <div className="mx-auto w-full max-w-7xl px-page-margin py-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Secure checkout</p>
            <h1 className="mt-2 font-display text-display-xl text-light-on-surface">Checkout</h1>
          </div>
          <Link to="/bag" className="link-underline font-label text-label-md">
            Back to Bag
          </Link>
        </div>

        {lines.length === 0 ? (
          <div className="surface mt-8 flex animate-scale-in flex-col items-center gap-4 px-6 py-20 text-center">
            <h2 className="font-headline text-headline-sm">Nothing to check out yet</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Your bag is empty — add something from the autumn edit first.
            </p>
            <Link to="/search" className="btn-primary btn-md">
              Browse catalog
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <form className="flex flex-col gap-4 lg:col-span-7" onSubmit={(event) => event.preventDefault()}>
              <section className="panel flex flex-col gap-4">
                <StepHeading step={1} title="Contact Details" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">Full name</span>
                    <input type="text" defaultValue="Arjun Mehta" className="field-square" required />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">Phone number</span>
                    <input type="tel" defaultValue="+91 98765 12345" className="field-square" required />
                  </label>
                </div>
              </section>

              <section className="panel flex flex-col gap-4">
                <StepHeading step={2} title="Shipping Address" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="font-label text-label-md text-light-on-surface">Street address / House/building</span>
                    <input
                      type="text"
                      defaultValue="123 MG Road, Apt 4B"
                      className="field-square"
                      required
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">City</span>
                    <input type="text" defaultValue="Bangalore" className="field-square" required />
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">State</span>
                      <select
                        className="select-field"
                      >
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
                        <option value="AP">Andhra Pradesh</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">PIN Code</span>
                      <input type="text" pattern="[0-9]{6}" className="field-square" />
                    </label>
                  </div>
                </div>
              </section>

              <section className="panel flex flex-col gap-4">
                <StepHeading step={3} title="Delivery Method" />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {deliveryOptions.map((option) => {
                    const active = delivery === option.key
                    return (
                      <label
                        key={option.key}
                        className={`flex cursor-pointer items-start justify-between gap-3 rounded-DEFAULT border-2 p-4 transition-[border-color,background-color,box-shadow,transform] duration-200 ${
                          active
                            ? 'border-light-primary bg-light-surface-container-low shadow-soft'
                            : 'border-light-outline-variant bg-light-surface-container-lowest hover:-translate-y-0.5 hover:shadow-soft'
                        }`}
                      >
                        <span className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="delivery"
                            checked={active}
                            onChange={() => setDelivery(option.key)}
                            className="mt-0.5 text-light-primary focus:ring-light-primary"
                          />
                          <span>
                            <span className="block font-label text-label-md text-light-on-surface">
                              {option.title}
                            </span>
                            <span className="block font-body text-body-sm text-light-on-surface-variant">
                              {option.note}
                            </span>
                          </span>
                        </span>
                        <span
                          className={`font-mono text-mono-sm tabular-nums ${option.price === 0 ? 'text-success' : 'text-light-on-surface'}`}
                        >
                          {option.price === 0 ? 'Free' : formatPrice(option.price)}
                        </span>
                      </label>
                    )
                  })}
                </div>
              </section>

              <section className="panel flex flex-col gap-4">
                <StepHeading step={4} title="Payment Method" />
                <div className="flex flex-wrap items-center gap-2">
                  {payments.map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setPayment(option.key)}
                      aria-pressed={payment === option.key}
                      className={`chip ${payment === option.key ? 'chip-active' : 'chip-idle'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {payment === 'card' ? (
                  <div className="grid animate-fade-in grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 sm:col-span-2">
                      <span className="font-label text-label-md text-light-on-surface">Card number</span>
                      <input
                        type="text"
                        defaultValue="4242 •••• •••• 4242"
                        inputMode="numeric"
                        className="field-square font-mono"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Expiration</span>
                      <input type="text" defaultValue="09 / 28" className="field-square font-mono" />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Security code</span>
                      <input type="text" defaultValue="842" className="field-square font-mono" />
                    </label>
                  </div>
                ) : (
                  <p className="animate-fade-in rounded-DEFAULT bg-light-surface-container-low p-4 font-body text-body-sm text-light-on-surface-variant">
                    {payment === 'apple' ? 'Apple Pay' : 'Shop Pay'} confirmation happens in the
                    provider sheet. This preview stops here and never captures payment details.
                  </p>
                )}
              </section>
            </form>

            <aside className="panel flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-5">
              <h2 className="font-headline text-headline-md text-light-on-surface">Order Summary</h2>

              <div className="flex flex-col gap-3">
                {lines.map((line) => (
                  <div key={`${line.id}-${line.size ?? ''}`} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={line.image}
                        alt={line.name}
                        className="h-12 w-12 rounded-DEFAULT border border-light-outline-variant object-cover"
                      />
                      <div>
                        <p className="font-label text-label-md text-light-on-surface">{line.name}</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          Qty {line.qty} · {line.meta ?? line.size}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                      {formatPrice(line.price * line.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
                  <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">Delivery</span>
                  <span
                    className={`font-mono text-mono-md tabular-nums ${deliveryFee === 0 ? 'text-success' : 'text-light-on-surface'}`}
                  >
                    {deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-light-outline-variant pt-3">
                  <span className="font-headline text-headline-sm text-light-on-surface">Total</span>
                  <span className="font-headline text-headline-md tabular-nums text-light-on-surface">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <button type="button" onClick={() => navigate('/orders')} className="btn-primary btn-lg w-full">
                Place Order · {formatPrice(total)}
              </button>
              <p className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant">
                <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                  info
                </span>
                Demo checkout. No payment is captured and no order record is created yet.
              </p>
            </aside>
          </div>
        )}
      </div>
    </StorefrontShell>
  )
}
