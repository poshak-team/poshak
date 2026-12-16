"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const VAT_RATE = 0.13;
const SHIPPING_CHARGE = 100;
const FREE_SHIPPING_THRESHOLD = 1500; // "Free shipping on orders above Rs. 1500"


// The Checkout.svg design charges Rs. 100 shipping even on a Rs. 6,900 order.
// Set to true to really apply the free-shipping rule above.
const APPLY_FREE_SHIPPING = false;

const CHECKOUT_KEY = "poshak-checkout";
const SAVED_ADDRESS_KEY = "poshak-saved-address";
const CART_KEY = "poshak-cart";


// TODO: remove once the real cart source exists. Used only when no cart is found,
// so the page can be previewed with the Checkout content.
const DEMO_CART = [
  { id: 1, name: "Sleeveless Dress", price: 1500, quantity: 1 },
  { id: 2, name: "Casual Dress", price: 1200, quantity: 2 },
  { id: 3, name: "Men’s Wear", price: 1000, quantity: 3 },
];

const CITIES_BY_PROVINCE = {
  "Koshi Province": ["Biratnagar", "Dharan", "Itahari", "Damak"],
  "Madhesh Province": ["Janakpur", "Birgunj", "Kalaiya", "Jaleshwar"],
  "Bagmati Province": ["Kathmandu", "Lalitpur", "Bhaktapur", "Hetauda"],
  "Gandaki Province": ["Pokhara", "Baglung", "Gorkha", "Besisahar"],
  "Lumbini Province": ["Butwal", "Bhairahawa", "Nepalgunj", "Ghorahi"],
  "Karnali Province": ["Birendranagar", "Jumla", "Dunai", "Manma"],
  "Sudurpashchim Province": ["Dhangadhi", "Mahendranagar", "Dipayal", "Tikapur"],
};

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  province: "",
  city: "",
  postalCode: "",
  country: "Nepal",
  saveAddress: false,
};

/* Browser storage helpers (read through useSyncExternalStore so SSR/hydration stay safe) */
const subscribeToStorage = (cb) => {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
};
const readStore = (store, key) => () => window[store].getItem(key) ?? "";
const readCart = readStore("localStorage", CART_KEY);
const readDraft = readStore("sessionStorage", CHECKOUT_KEY);
const readSaved = readStore("localStorage", SAVED_ADDRESS_KEY);
const readServer = () => ""; // server render: no browser storage yet

const safeParse = (raw) => {
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return undefined; // corrupt data
  }
};

const formatPrice = (n) => `Rs. ${Math.round(n).toLocaleString("en-IN")}`;

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

function validate(v) {
  const e = {};
  if (!v.fullName.trim()) e.fullName = "Full name is required.";

  const phone = v.phone.replace(/[\s-]/g, "");
  if (!phone) e.phone = "Phone number is required.";
  else if (!/^(\+977)?9[78]\d{8}$/.test(phone))
    e.phone = "Enter a valid Nepal number, e.g. +977 98XXXXXXXX.";

  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Enter a valid email address.";

  if (!v.address.trim()) e.address = "Delivery address is required.";
  if (!v.province) e.province = "Please select your province.";
  if (!v.city) e.city = "Please select your city.";

  if (!v.postalCode.trim()) e.postalCode = "Postal code is required.";
  else if (!/^\d{5}$/.test(v.postalCode.trim()))
    e.postalCode = "Postal code must be 5 digits, e.g. 44600.";

  if (!v.country) e.country = "Please select your country.";
  return e;
}

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

function TruckIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 41 30" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M2 0h24a2 2 0 0 1 2 2v20H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Z" />
      <path d="M30 7h6.5l4.5 7v8H30V7Z" />
      <circle cx="9" cy="24" r="6" fill="#D1D5DB" />
      <circle cx="9" cy="24" r="4.2" />
      <circle cx="9" cy="24" r="1.6" fill="#D1D5DB" />
      <circle cx="32" cy="24" r="6" fill="#D1D5DB" />
      <circle cx="32" cy="24" r="4.2" />
      <circle cx="32" cy="24" r="1.6" fill="#D1D5DB" />
    </svg>
  );
}
function ArrowIcon({ direction = "right", className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {direction === "right" ? (
        <path d="M4 12h16m-6-6 6 6-6 6" />
      ) : (
        <path d="M20 12H4m6-6-6 6 6 6" />
      )}
    </svg>
  );
}

function CaretIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 10 6" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 0h10L5 6z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Form controls                                                       */
/* ------------------------------------------------------------------ */

const controlBase =
  "w-full rounded-[10px] border border-black/18 bg-[#D9D9D9] px-[10px] text-sm text-black " +
  "placeholder:text-black/80 outline-offset-2 aria-[invalid=true]:border-[#FB0859]";

function Field({ id, label, required, error, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-[9px] block text-sm leading-5 text-black">
        {label}
        {required && (
          <span className="ml-1.5 text-[#FB0859]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-[#FB0859]">
          {error}
        </p>
      )}
    </div>
  );
}

function TextField({ id, label, required, error, value, onChange, ...rest }) {
  return (
    <Field id={id} label={label} required={required} error={error}>
      <input
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${controlBase} h-[39px]`}
        {...rest}
      />
    </Field>
  );
}

function SelectField({ id, label, required, error, value, onChange, placeholder, options, disabled }) {
  return (
    <Field id={id} label={label} required={required} error={error}>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${controlBase} h-[46px] appearance-none pr-10 disabled:cursor-not-allowed`}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <CaretIcon className="pointer-events-none absolute right-[60px] top-1/2 hidden h-[6px] w-[10px] -translate-y-1/2 text-black sm:block" />
        <CaretIcon className="pointer-events-none absolute right-4 top-1/2 h-[6px] w-[10px] -translate-y-1/2 text-black sm:hidden" />
      </div>
    </Field>
  );
}

function CityField({ value, onChange, error, suggestions }) {
  return (
    <Field id="city" label="City" required error={error}>
      <div className="relative">
        <input
          id="city"
          name="city"
          list="city-suggestions"
          value={value}
          onChange={onChange}
          required
          autoComplete="address-level2"
          placeholder="Enter your City"
          aria-invalid={!!error}
          aria-describedby={error ? "city-error" : undefined}
          className={`${controlBase} h-[46px] pr-10`}
        />
        <datalist id="city-suggestions">
          {suggestions.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        <CaretIcon className="pointer-events-none absolute right-4 top-1/2 h-[6px] w-[10px] -translate-y-1/2 text-black sm:right-[60px]" />
      </div>
    </Field>
  );
}

/* ------------------------------------------------------------------ */
/* Order summary                                                       */
/* ------------------------------------------------------------------ */

function OrderItem({ item }) {
  return (
    <li className="flex items-start gap-[11px]">
      <div
        className="h-[30px] w-[28px] shrink-0 rounded-md bg-[#F7F7F7] bg-[length:4px_4px] bg-[image:repeating-conic-gradient(#ECECEC_0_25%,#F9F9F9_0_50%)]"
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm leading-[17px] text-black">{item.name}</p>
        <p className="text-xs leading-[15px] text-black">Qty: {item.quantity}</p>
      </div>
      <p className="mr-[15px] w-[48px] shrink-0 text-center text-xs leading-[14px] text-black">
        Rs.
        <br />
        {(item.price * item.quantity).toLocaleString("en-IN")}
      </p>
    </li>
  );
}
function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between text-sm leading-8 text-black">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
function SummaryShell({ children }) {
  return (
    <aside
      aria-labelledby="order-summary-heading"
      className="self-start rounded-[15px] bg-[#D9D9D9] p-[18px] pb-[42px] lg:mt-[38px] lg:min-h-[568px]"
    >
      <h2 id="order-summary-heading" className="mb-[21px] pt-[1px] text-xl font-bold leading-7 text-black">
        Order Summary
      </h2>
      {children}
    </aside>
  );
}

function SummaryMessage({ children, tone = "text-black" }) {
  return (
    <p role="status" className={`py-8 text-center text-sm ${tone}`}>
      {children}
    </p>
  );
}

function OrderSummary({ items, subtotal, vat, shipping, total }) {
  const [open, setOpen] = useState(true);

  return (
    <SummaryShell>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="order-items"
        className="flex w-full items-center justify-between text-xs text-black"
      >
        <span>
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
        <CaretIcon className={`mr-[3px] h-[5px] w-[8px] transition-transform ${open ? "" : "-rotate-90"}`} />
      </button>

      <ul id="order-items" hidden={!open} className="mt-[26px] flex flex-col gap-[22px]">
        {items.map((item) => (
          <OrderItem key={item.id} item={item} />
        ))}
      </ul>

      <hr className="mb-[17px] mt-[14px] border-t border-[#999999]" />

      <div>
        <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
        <SummaryRow label="Vat(13%)" value={formatPrice(vat)} />
        <SummaryRow label="Shipping" value={formatPrice(shipping)} />
      </div>

      <hr className="mb-[23px] mt-[10px] border-t border-[#999999]" />

      <div className="flex h-[58px] items-center gap-7 rounded-[10px] bg-[#D1D5DB] px-5">
        <TruckIcon className="h-[30px] w-[41px] shrink-0 text-black" />
        <p className="text-[11px] font-bold leading-5 text-black">
          Free shipping on orders above Rs. 1500
          <br />
          Estimated delivery: 3-5 business days.
        </p>
      </div>

      <div className="mt-[21px] flex items-center justify-between text-lg font-bold text-black">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </SummaryShell>
  );
}

/* ------------------------------------------------------------------ */
/* 16.8 Checkout action buttons                                        */
/* ------------------------------------------------------------------ */

const actionBtnBase =
  "inline-flex h-[51px] items-center justify-center gap-[10px] whitespace-nowrap text-[13px] font-bold";

function CheckoutActions({ disabled }) {
  return (
    <div className="mt-[22px] flex w-full max-w-[775px] flex-col-reverse gap-2 bg-white p-[5px] opacity-100 sm:h-[61px] sm:flex-row sm:items-center sm:justify-between sm:gap-3">
      {/* Back to cart (left) */}
      <Link
        href="/cart"
        className={`${actionBtnBase} w-full rounded-lg px-[14px] text-black hover:bg-black/5 sm:w-auto sm:justify-start`}
      >
        <ArrowIcon direction="left" className="h-[22px] w-[22px] shrink-0" />
        Back to cart
      </Link>

      {/* Continue to Delivery (right) - submits the form; validation then routes to /checkout/delivery */}

      <button
        type="submit"
        disabled={disabled}
        className={`${actionBtnBase} w-full rounded-lg bg-black px-5 text-white hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-50 sm:w-[210px] sm:max-w-[60%]`}
      >
        Continue to Delivery
        <ArrowIcon className="h-[22px] w-[22px] shrink-0" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function CheckoutPage() {
  const router = useRouter();
  const [edits, setEdits] = useState({});
  const [errors, setErrors] = useState({});

  const cartRaw = useSyncExternalStore(subscribeToStorage, readCart, readServer);
  const draftRaw = useSyncExternalStore(subscribeToStorage, readDraft, readServer);
  const savedRaw = useSyncExternalStore(subscribeToStorage, readSaved, readServer);

  /* Cart: real cart from storage, else the demo items (see DEMO_CART) */
  const { items, loadError } = useMemo(() => {
    const cart = safeParse(cartRaw);
    if (cart === undefined)
      return { items: [], loadError: "We couldn’t load your cart. Please go back and try again." };
    return { items: Array.isArray(cart) && cart.length ? cart : DEMO_CART, loadError: "" };
  }, [cartRaw]);

  /* Form values: defaults < saved address < in-progress draft < current edits */
  const form = useMemo(() => {
    const draft = safeParse(draftRaw);
    const saved = safeParse(savedRaw);
    const restored = draft || (saved && { ...saved, saveAddress: true }) || {};
    return { ...INITIAL_FORM, ...restored, ...edits };
  }, [draftRaw, savedRaw, edits]);

  /* Calculations */
  const { subtotal, vat, shipping, total } = useMemo(() => {
    const sub = (items || []).reduce((s, i) => s + i.price * i.quantity, 0);
    const v = Math.round(sub * VAT_RATE);
    const free = sub === 0 || (APPLY_FREE_SHIPPING && sub > FREE_SHIPPING_THRESHOLD);
    const ship = free ? 0 : SHIPPING_CHARGE;
    return { subtotal: sub, vat: v, shipping: ship, total: sub + v + ship };
  }, [items]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEdits((ed) => ({
      ...ed,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "province" ? { city: "" } : {}),
    }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify(form));
    if (form.saveAddress) localStorage.setItem(SAVED_ADDRESS_KEY, JSON.stringify(form));
    else localStorage.removeItem(SAVED_ADDRESS_KEY);
    router.push("/checkout/delivery");
  };

  const cities = CITIES_BY_PROVINCE[form.province] || [];

  return (
    <div className="w-full flex-1 bg-white font-[family-name:var(--font-inter)]">
    <main className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-[34px] md:px-10 xl:px-0">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-lg leading-7 text-black">
        <Link href="/" className="hover:underline">Home</Link>
        {" / "}
        <Link href="/cart" className="hover:underline">Cart</Link>
        {" / "}
        <span aria-current="page" className="font-bold">Checkout</span>
      </nav>

      <div className="mt-[28px] grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,846fr)_minmax(320px,413fr)]">
        {/* LEFT: customer information */}
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-label="Customer information"
          className="self-start rounded-[10px] bg-[#F5F4EF] p-5 pb-[38px]"
        >
          <div className="grid grid-cols-1 gap-x-[18px] gap-y-[18px] pt-[14px] sm:grid-cols-2">
            <TextField id="fullName" label="Full Name" required placeholder="Enter your full name"
              value={form.fullName} onChange={handleChange} error={errors.fullName} autoComplete="name" />
            <TextField id="phone" label="Phone Number" required placeholder="+977 98XXXXXXXX" type="tel"
              value={form.phone} onChange={handleChange} error={errors.phone} autoComplete="tel" />

            <div className="sm:col-span-2">
              <TextField id="email" label="Email Address (optional)" placeholder="eg. kripa@gmail.com" type="email"
                value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
            </div>
            <div className="sm:col-span-2">
              <TextField id="address" label="Address" required placeholder="Enter your full delivery address"
                value={form.address} onChange={handleChange} error={errors.address} autoComplete="street-address" />
            </div>

            <SelectField id="province" label="Province" required placeholder="Select your Province"
              options={Object.keys(CITIES_BY_PROVINCE)} value={form.province} onChange={handleChange} error={errors.province} />
            <CityField
              value={form.city}
              onChange={handleChange}
              error={errors.city}
              suggestions={cities}
            />

            <TextField id="postalCode" label="Postal Code" required placeholder="eg. 44600" inputMode="numeric" maxLength={5}
              value={form.postalCode} onChange={handleChange} error={errors.postalCode} autoComplete="postal-code" />
            <SelectField id="country" label="Country" required options={["Nepal"]}
              value={form.country} onChange={handleChange} error={errors.country} />
          </div>

          {/* Delivery notice */}
          <div className="mt-[37px] flex min-h-[55px] w-full max-w-[442px] items-center gap-[22px] rounded-[10px] bg-[#D1D5DB] px-[20px] py-2">
            <TruckIcon className="h-[18px] w-[22px] shrink-0 text-black" />
            <p className="text-xs font-bold leading-[18px] text-black">
              We deliver across all major locations in Nepal.
              <br />
              Your order will be safely shipped to your provided address.
            </p>
          </div>

          {/* Save address */}
          <label className="mt-[37px] flex min-h-5 w-[270px] max-w-full cursor-pointer flex-row items-center gap-[11px] opacity-100">
            <span className="relative box-border h-5 w-5 shrink-0 border border-solid border-[#00000054] bg-white opacity-100 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-black">
              <input
                type="checkbox"
                name="saveAddress"
                checked={form.saveAddress}
                onChange={handleChange}
                className="peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[1.5px] top-[1.5px] hidden h-[15px] w-[15px] items-center justify-center bg-[#E6E6E6] peer-checked:flex"
              >
                <svg viewBox="0 0 15 15" fill="none" className="h-[15px] w-[15px]">
                  <path
                    d="M3.5 7.8l2.7 2.7 5.3-5.6"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
            <span className="flex min-h-[17px] w-[239px] min-w-0 items-center text-[14px] font-normal not-italic leading-none tracking-normal text-black">
              Select this address for future orders
            </span>
          </label>

          {/* Actions */}
          <CheckoutActions disabled={items.length === 0} />
        </form>

        {/* RIGHT: order summary */}
        {loadError ? (
          <SummaryShell>
            <SummaryMessage tone="text-[#FB0859]">{loadError}</SummaryMessage>
          </SummaryShell>
        ) : (
          <OrderSummary items={items} subtotal={subtotal} vat={vat} shipping={shipping} total={total} />
        )}
      </div>
    </main>
    </div>
  );
}