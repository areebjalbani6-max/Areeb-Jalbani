import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Lock,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  buildWhatsAppOrderUrl,
  FREE_DELIVERY_THRESHOLD,
  HMA_CONTACT_NUMBER,
  HMA_LOGO_PATH,
  STANDARD_DELIVERY_FEE,
  type PolicyType,
  type ProductItem,
} from '../data/hmaData';

export interface CheckoutLineItem {
  product: ProductItem;
  size: string;
  quantity: number;
}

interface CheckoutPageProps {
  items: CheckoutLineItem[];
  source: 'buy-now' | 'cart';
  onBack: () => void;
  onOpenCart: () => void;
  onOpenPolicy: (policy: PolicyType) => void;
  onCompleteOrder: (
    purchased: Array<{ productId: string; quantity: number }>,
    clearCart: boolean,
  ) => void;
  onContinueShopping: () => void;
}

type BillingMode = 'same' | 'different';

export function CheckoutPage({
  items,
  source,
  onBack,
  onOpenCart,
  onOpenPolicy,
  onCompleteOrder,
  onContinueShopping,
}: CheckoutPageProps) {
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  // Contact
  const [contactInput, setContactInput] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(false);

  // Shipping Address
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');

  // Billing Address
  const [billingMode, setBillingMode] = useState<BillingMode>('same');
  const [billingFirstName, setBillingFirstName] = useState('');
  const [billingLastName, setBillingLastName] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [billingApartment, setBillingApartment] = useState('');
  const [billingCity, setBillingCity] = useState('');
  const [billingPostalCode, setBillingPostalCode] = useState('');
  const [billingPhone, setBillingPhone] = useState('');

  const [formError, setFormError] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedOrderRef, setConfirmedOrderRef] = useState('');
  const [confirmedWhatsappUrl, setConfirmedWhatsappUrl] = useState('');
  const [confirmedCustomerName, setConfirmedCustomerName] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.pricePkr * item.quantity,
    0,
  );
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const shippingCost = qualifiesFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const totalPkr = subtotal + shippingCost;
  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const isShippingComplete = Boolean(
    contactInput.trim() &&
      firstName.trim() &&
      lastName.trim() &&
      address.trim() &&
      city.trim() &&
      phone.trim(),
  );

  const isDifferentBillingComplete =
    billingMode === 'same' ||
    Boolean(
      billingFirstName.trim() &&
        billingLastName.trim() &&
        billingAddress.trim() &&
        billingCity.trim(),
    );

  const isCheckoutReady = items.length > 0 && isShippingComplete && isDifferentBillingComplete;

  const fullCustomerName = `${firstName.trim()} ${lastName.trim()}`.trim();

  const itemsTextBlock = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.product.name} | Size: ${item.size} | Qty: ${item.quantity} | Rs. ${(
          item.product.pricePkr * item.quantity
        ).toLocaleString()}`,
    )
    .join('\n');

  const billingDetailsBlock =
    billingMode === 'same'
      ? 'Billing Address: Same as shipping address'
      : [
          'Billing Address: Use a different billing address',
          `Billing Name: ${billingFirstName.trim()} ${billingLastName.trim()}`,
          `Billing Address: ${billingAddress.trim()}${
            billingApartment.trim() ? `, ${billingApartment.trim()}` : ''
          }`,
          `Billing City: ${billingCity.trim()}${
            billingPostalCode.trim() ? ` (${billingPostalCode.trim()})` : ''
          }`,
          billingPhone.trim() ? `Billing Phone: ${billingPhone.trim()}` : null,
        ]
          .filter(Boolean)
          .join('\n');

  const whatsappMessage = [
    '*New Order — HMA Clothing*',
    itemsTextBlock,
    '',
    `Subtotal: Rs. ${subtotal.toLocaleString()}`,
    `Shipping: ${qualifiesFreeDelivery ? 'FREE (Order Rs. 5,000+)' : `Rs. ${shippingCost.toLocaleString()}`}`,
    `Total Payable: Rs. ${totalPkr.toLocaleString()}`,
    'Payment Method: Cash on Delivery (COD)',
    '',
    '*Contact & Shipping Details:*',
    `Contact: ${contactInput.trim()}`,
    `Name: ${fullCustomerName}`,
    `Phone: ${phone.trim()}`,
    `Country: Pakistan`,
    `City: ${city.trim()}${postalCode.trim() ? ` (${postalCode.trim()})` : ''}`,
    `Address: ${address.trim()}${apartment.trim() ? `, ${apartment.trim()}` : ''}`,
    '',
    '*Billing Address:*',
    billingDetailsBlock,
  ].join('\n');

  const whatsappUrl = buildWhatsAppOrderUrl(whatsappMessage);

  const finalizeOrder = () => {
    setFormError('');
    setConfirmedCustomerName(fullCustomerName);
    setConfirmedWhatsappUrl(whatsappUrl);
    setConfirmedOrderRef(`HMA-${Math.floor(1000 + Math.random() * 9000)}`);
    onCompleteOrder(
      items.map((item) => ({ productId: item.product.id, quantity: item.quantity })),
      source === 'cart',
    );
    setOrderConfirmed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleIncompleteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isShippingComplete) {
      setFormError(
        'Please complete your contact, full name, delivery address, city, and phone number.',
      );
      return;
    }
    if (!isDifferentBillingComplete) {
      setFormError(
        'Please complete all required billing address fields or select "Same as shipping address".',
      );
      return;
    }
    finalizeOrder();
  };

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Clean Shopify / FITTED Checkout Header */}
      <header className="border-b border-[#E5E5E5] bg-white">
        <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555555] hover:text-[#111111] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onContinueShopping}
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#111111]"
            aria-label="Return to HMA Storefront"
          >
            <img
              src={HMA_LOGO_PATH}
              alt="HMA Clothing"
              className="h-8 w-8 object-cover rounded-sm"
            />
            <span className="font-serif text-xl font-semibold tracking-[0.22em] text-[#111111] uppercase">
              HMA
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="View shopping bag"
            className="relative p-2 text-[#111111] hover:text-[#555555] transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-[#301A0A] text-white text-[10px] font-sans tabular-nums font-semibold rounded-full flex items-center justify-center">
                {totalItemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Collapsible Order Summary Bar (matching Shopify Checkout) */}
      {!orderConfirmed && (
        <div className="lg:hidden border-b border-[#E5E5E5] bg-[#FAFAFA]">
          <div className="max-w-[1100px] mx-auto px-6">
            <button
              type="button"
              onClick={() => setMobileSummaryOpen((prev) => !prev)}
              aria-expanded={mobileSummaryOpen}
              className="w-full py-4 flex items-center justify-between text-xs font-medium text-[#111111]"
            >
              <span className="inline-flex items-center gap-2">
                <span>{mobileSummaryOpen ? 'Hide order summary' : 'Show order summary'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSummaryOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
              <span className="font-sans tabular-nums text-sm font-semibold text-[#111111]">
                Rs. {totalPkr.toLocaleString()}
              </span>
            </button>

            {mobileSummaryOpen && (
              <div className="pb-5 pt-2 border-t border-[#E5E5E5] space-y-4">
                <OrderSummaryList
                  items={items}
                  subtotal={subtotal}
                  qualifiesFreeDelivery={qualifiesFreeDelivery}
                  shippingCost={shippingCost}
                  totalPkr={totalPkr}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Checkout Body */}
      <div className="max-w-[1100px] mx-auto px-6 py-8 md:py-12">
        {orderConfirmed ? (
          <div className="max-w-xl mx-auto border border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#301A0A] text-white flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans tabular-nums text-xs text-[#666666]">
                  Order {confirmedOrderRef}
                </p>
                <h1 className="font-serif text-2xl font-semibold text-[#111111]">
                  Thank you, {confirmedCustomerName}!
                </h1>
              </div>
            </div>

            <div className="border border-[#E5E5E5] bg-white p-4 space-y-2 text-xs text-[#555555] leading-relaxed">
              <p className="font-semibold text-[#111111]">Your order has been forwarded to WhatsApp</p>
              <p>
                All shipping, payment (Cash on Delivery), and billing address details have been
                prepared for our dispatch desk at{' '}
                <strong className="font-sans tabular-nums text-[#111111]">
                  {HMA_CONTACT_NUMBER}
                </strong>
                . If WhatsApp did not open automatically, click the button below.
              </p>
            </div>

            <div className="border border-[#E5E5E5] bg-white p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#666666]">Payment method</span>
                <span className="font-medium text-[#111111]">Cash on Delivery (COD)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Delivery</span>
                <span className="font-sans tabular-nums font-medium text-[#111111]">
                  {qualifiesFreeDelivery ? 'FREE (Orders Rs. 5,000+)' : `Rs. ${shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Billing address</span>
                <span className="font-medium text-[#111111]">
                  {billingMode === 'same'
                    ? 'Same as shipping address'
                    : 'Use a different billing address'}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EEEEEE] flex justify-between text-sm font-semibold text-[#111111]">
                <span>Total</span>
                <span className="font-sans tabular-nums">Rs. {totalPkr.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {confirmedWhatsappUrl && (
                <a
                  href={confirmedWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3.5 px-5 bg-[#301A0A] hover:bg-[#432610] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  Open WhatsApp Order
                </a>
              )}
              <button
                type="button"
                onClick={onContinueShopping}
                className="flex-1 py-3.5 px-5 border border-[#D4D4D4] bg-white text-[#111111] hover:border-[#111111] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Shopify-Style Checkout Form */}
            <form onSubmit={handleIncompleteSubmit} className="lg:col-span-7 space-y-8">
              {formError && (
                <div className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700">
                  {formError}
                </div>
              )}

              {/* 1. Contact */}
              <section className="space-y-3">
                <h2 className="text-base font-semibold text-[#111111]">Contact</h2>
                <input
                  type="text"
                  placeholder="Email or mobile phone number"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  className="w-full h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                />
                <label className="inline-flex items-center gap-2.5 text-xs text-[#555555] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={marketingOptIn}
                    onChange={(e) => setMarketingOptIn(e.target.checked)}
                    className="w-4 h-4 accent-[#301A0A] rounded border-[#CCCCCC]"
                  />
                  <span>Email me with news and offers</span>
                </label>
              </section>

              {/* 2. Delivery */}
              <section className="space-y-3">
                <h2 className="text-base font-semibold text-[#111111]">Delivery</h2>

                <div>
                  <label className="block text-[11px] text-[#666666] mb-1">Country/Region</label>
                  <select
                    value="Pakistan"
                    disabled
                    className="w-full h-11 rounded border border-[#D4D4D4] bg-[#FAFAFA] px-3.5 text-sm text-[#111111]"
                  >
                    <option value="Pakistan">Pakistan</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    type="text"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                />

                <input
                  type="text"
                  placeholder="Apartment, suite, etc. (optional)"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  className="w-full h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    type="text"
                    placeholder="Postal code (optional)"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm font-sans tabular-nums text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <input
                  type="tel"
                  placeholder="Phone (e.g. 03001234567)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm font-sans tabular-nums text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                />
              </section>

              {/* 3. Shipping Method (Free for Rs. 5,000 or more) */}
              <section className="space-y-3">
                <h2 className="text-base font-semibold text-[#111111]">Shipping method</h2>
                <div className="rounded border border-[#111111] bg-[#FAFAFA] px-4 py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Truck className="w-4 h-4 text-[#301A0A] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-[#111111]">
                        {qualifiesFreeDelivery
                          ? 'Free Delivery'
                          : 'Standard Delivery (Pakistan COD)'}
                      </p>
                      <p className="text-xs text-[#666666] mt-0.5">
                        {qualifiesFreeDelivery
                          ? 'Your order is Rs. 5,000 or above — Free Nationwide Delivery unlocked.'
                          : `Free Delivery on orders of Rs. ${FREE_DELIVERY_THRESHOLD.toLocaleString()} or above.`}
                      </p>
                    </div>
                  </div>
                  <span className="font-sans tabular-nums text-sm font-semibold text-[#111111] shrink-0">
                    {qualifiesFreeDelivery ? 'FREE' : `Rs. ${shippingCost.toLocaleString()}`}
                  </span>
                </div>
              </section>

              {/* 4. Payment — Strictly Cash on Delivery (COD) only */}
              <section className="space-y-3">
                <div>
                  <h2 className="text-base font-semibold text-[#111111]">Payment</h2>
                  <p className="text-xs text-[#666666] mt-0.5 flex items-center gap-1.5">
                    <Lock className="w-3 h-3" />
                    <span>Cash on Delivery is available across Pakistan.</span>
                  </p>
                </div>

                <div className="rounded border border-[#111111] overflow-hidden">
                  <div className="bg-white px-4 py-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-4 h-4 rounded-full border-[5px] border-[#301A0A] bg-white shrink-0" />
                      <span className="text-sm font-medium text-[#111111]">
                        Cash on Delivery (COD)
                      </span>
                    </div>
                  </div>
                  <div className="bg-[#F5F5F5] border-t border-[#E5E5E5] px-4 py-3.5 text-xs text-[#555555] leading-relaxed">
                    Pay with cash when your parcel is delivered to your doorstep anywhere in
                    Pakistan.
                  </div>
                </div>
              </section>

              {/* 5. Billing Address — Same as shipping / Different billing address */}
              <section className="space-y-3">
                <h2 className="text-base font-semibold text-[#111111]">Billing address</h2>

                <div className="rounded border border-[#D4D4D4] overflow-hidden divide-y divide-[#E5E5E5]">
                  {/* Option 1: Same as shipping address */}
                  <button
                    type="button"
                    onClick={() => setBillingMode('same')}
                    className={`w-full px-4 py-3.5 flex items-center gap-3 text-left transition-colors ${
                      billingMode === 'same' ? 'bg-[#FAFAFA]' : 'bg-white hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full shrink-0 ${
                        billingMode === 'same'
                          ? 'border-[5px] border-[#301A0A] bg-white'
                          : 'border border-[#CCCCCC] bg-white'
                      }`}
                    />
                    <span className="text-sm font-medium text-[#111111]">
                      Same as shipping address
                    </span>
                  </button>

                  {/* Option 2: Use a different billing address */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setBillingMode('different')}
                      className={`w-full px-4 py-3.5 flex items-center gap-3 text-left transition-colors ${
                        billingMode === 'different'
                          ? 'bg-[#FAFAFA]'
                          : 'bg-white hover:bg-[#FAFAFA]'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full shrink-0 ${
                          billingMode === 'different'
                            ? 'border-[5px] border-[#301A0A] bg-white'
                            : 'border border-[#CCCCCC] bg-white'
                        }`}
                      />
                      <span className="text-sm font-medium text-[#111111]">
                        Use a different billing address
                      </span>
                    </button>

                    {billingMode === 'different' && (
                      <div className="bg-[#F5F5F5] border-t border-[#E5E5E5] p-4 space-y-3">
                        <div>
                          <label className="block text-[11px] text-[#666666] mb-1">
                            Country/Region
                          </label>
                          <select
                            value="Pakistan"
                            disabled
                            className="w-full h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111]"
                          >
                            <option value="Pakistan">Pakistan</option>
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="First name"
                            value={billingFirstName}
                            onChange={(e) => setBillingFirstName(e.target.value)}
                            className="h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                          />
                          <input
                            type="text"
                            placeholder="Last name"
                            value={billingLastName}
                            onChange={(e) => setBillingLastName(e.target.value)}
                            className="h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                          />
                        </div>

                        <input
                          type="text"
                          placeholder="Address"
                          value={billingAddress}
                          onChange={(e) => setBillingAddress(e.target.value)}
                          className="w-full h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                        />

                        <input
                          type="text"
                          placeholder="Apartment, suite, etc. (optional)"
                          value={billingApartment}
                          onChange={(e) => setBillingApartment(e.target.value)}
                          className="w-full h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="City"
                            value={billingCity}
                            onChange={(e) => setBillingCity(e.target.value)}
                            className="h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                          />
                          <input
                            type="text"
                            placeholder="Postal code (optional)"
                            value={billingPostalCode}
                            onChange={(e) => setBillingPostalCode(e.target.value)}
                            className="h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm font-sans tabular-nums text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                          />
                        </div>

                        <input
                          type="tel"
                          placeholder="Phone (optional)"
                          value={billingPhone}
                          onChange={(e) => setBillingPhone(e.target.value)}
                          className="w-full h-11 rounded border border-[#D4D4D4] bg-white px-3.5 text-sm font-sans tabular-nums text-[#111111] placeholder:text-[#767676] focus:outline-none focus:border-[#111111]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Complete Order CTA */}
              <div className="pt-2">
                {isCheckoutReady ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={finalizeOrder}
                    className="block w-full text-center rounded bg-[#301A0A] hover:bg-[#432610] text-white py-4 text-sm font-semibold tracking-wide transition-colors"
                  >
                    Complete order · Rs. {totalPkr.toLocaleString()}
                  </a>
                ) : (
                  <button
                    type="submit"
                    className="w-full rounded bg-[#301A0A] hover:bg-[#432610] text-white py-4 text-sm font-semibold tracking-wide transition-colors"
                  >
                    Complete order · Rs. {totalPkr.toLocaleString()}
                  </button>
                )}
              </div>

              {/* Footer Policy Links matching Shopify Checkout */}
              <div className="pt-6 border-t border-[#E5E5E5] flex flex-wrap items-center gap-5 text-xs text-[#666666]">
                <button
                  type="button"
                  onClick={() => onOpenPolicy('exchange')}
                  className="underline underline-offset-4 hover:text-[#111111]"
                >
                  Exchange Policy (15 Days)
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('shipping')}
                  className="underline underline-offset-4 hover:text-[#111111]"
                >
                  Delivery Policy
                </button>
                <a
                  href={`tel:${HMA_CONTACT_NUMBER}`}
                  className="font-sans tabular-nums underline underline-offset-4 hover:text-[#111111]"
                >
                  Support: {HMA_CONTACT_NUMBER}
                </a>
              </div>
            </form>

            {/* Right Column: Desktop Sticky Order Summary */}
            <aside className="hidden lg:block lg:col-span-5 bg-[#FAFAFA] border border-[#E5E5E5] p-6 md:p-7 lg:sticky lg:top-8">
              <OrderSummaryList
                items={items}
                subtotal={subtotal}
                qualifiesFreeDelivery={qualifiesFreeDelivery}
                shippingCost={shippingCost}
                totalPkr={totalPkr}
              />
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

interface OrderSummaryListProps {
  items: CheckoutLineItem[];
  subtotal: number;
  qualifiesFreeDelivery: boolean;
  shippingCost: number;
  totalPkr: number;
}

function OrderSummaryList({
  items,
  subtotal,
  qualifiesFreeDelivery,
  shippingCost,
  totalPkr,
}: OrderSummaryListProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-4">
        {items.map((item) => {
          const thumb = item.product.images[0]?.src ?? null;
          return (
            <div
              key={`${item.product.id}-${item.size}`}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative w-16 h-20 bg-white border border-[#D4D4D4] rounded shrink-0">
                  {thumb && (
                    <img
                      src={thumb}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-top rounded"
                    />
                  )}
                  <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1.5 rounded-full bg-[#301A0A] text-white font-sans tabular-nums text-[11px] font-semibold flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-[#111111] leading-snug">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-[#666666] mt-0.5">Size: {item.size}</p>
                </div>
              </div>
              <p className="font-sans tabular-nums text-xs sm:text-sm font-medium text-[#111111] shrink-0">
                Rs. {(item.product.pricePkr * item.quantity).toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>

      <div className="border-t border-[#E5E5E5] pt-4 space-y-2.5 text-xs sm:text-sm">
        <div className="flex items-center justify-between text-[#555555]">
          <span>Subtotal</span>
          <span className="font-sans tabular-nums font-medium text-[#111111]">
            Rs. {subtotal.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between text-[#555555]">
          <span>Shipping</span>
          <span className="font-sans tabular-nums font-medium text-[#111111]">
            {qualifiesFreeDelivery ? 'FREE' : `Rs. ${shippingCost.toLocaleString()}`}
          </span>
        </div>
      </div>

      <div className="border-t border-[#E5E5E5] pt-4 flex items-baseline justify-between">
        <span className="text-sm font-semibold text-[#111111]">Total</span>
        <div className="flex items-baseline gap-2">
          <span className="text-[11px] text-[#666666] uppercase">PKR</span>
          <span className="font-sans tabular-nums text-lg font-semibold text-[#111111]">
            Rs. {totalPkr.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
