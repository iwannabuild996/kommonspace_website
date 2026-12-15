import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, CreditCard, Landmark, Smartphone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/whatsapp";
import { PAYMENT_DETAILS, isConfigured } from "@/lib/paymentDetails";

const CopyButton = ({ value, label }: { value: string; label: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable - user can still select the text manually
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="shrink-0 inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted transition-colors"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
};

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between gap-3 py-3 border-b border-border last:border-0">
    <div className="min-w-0">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="font-medium text-foreground break-all">{value}</p>
    </div>
    <CopyButton value={value} label={label} />
  </div>
);

const Pay = () => {
  const { upi, bank, razorpayUrl } = PAYMENT_DETAILS;
  const upiQuery = `pa=${encodeURIComponent(upi.id)}&pn=${encodeURIComponent(upi.payeeName)}&cu=INR`;
  const upiUri = `upi://pay?${upiQuery}`;
  const gpayUri = `gpay://upi/pay?${upiQuery}`;
  const phonepeUri = `phonepe://pay?${upiQuery}`;
  const upiReady = isConfigured(upi.id);
  const bankReady = isConfigured(bank.accountNumber) && isConfigured(bank.ifsc);
  const gatewayReady = isConfigured(razorpayUrl);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Make a Payment | KommonSpace</title>
        <meta name="description" content="Pay KommonSpace securely via UPI, bank transfer, or card." />
        {/* Shared privately with customers, so keep it out of search results */}
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={`${window.location.origin}/pay`} />
      </Helmet>

      <Navbar />

      <main className="container mx-auto px-4 pt-28 pb-16">
        <div className="max-w-5xl mx-auto">
          <header className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Make a Payment</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose whichever method suits you. We recommend <strong>UPI</strong> or{" "}
              <strong>bank transfer</strong>, since both are completely free of charges.
            </p>
          </header>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* UPI - primary */}
            <section className="rounded-2xl border-2 border-primary bg-card p-6 shadow-sm lg:row-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="flex items-center gap-2 text-xl font-semibold">
                  <Smartphone className="h-5 w-5 text-primary" /> Pay via UPI
                </h2>
                <span className="rounded-full bg-green-100 text-green-700 text-xs font-semibold px-3 py-1">
                  Recommended · No charges
                </span>
              </div>

              <div className="flex flex-col items-center gap-3 py-4">
                {upiReady ? (
                  <div className="rounded-xl border border-border bg-white p-4">
                    <QRCodeSVG value={upiUri} size={208} level="M" />
                  </div>
                ) : (
                  <div className="flex h-[240px] w-[240px] items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted-foreground">
                    QR code coming soon
                  </div>
                )}
                <p className="text-sm text-muted-foreground text-center">
                  Scan with any UPI app: Google Pay, PhonePe, Paytm, BHIM and more.
                </p>
                <div className="mt-2 flex justify-center">
                  <img
                    src="/payment/idfc-first-bank.jpg"
                    alt="IDFC FIRST Bank"
                    className="h-9 w-auto rounded-md"
                  />
                </div>
              </div>

              {upiReady && (
                <>
                  <Row label="UPI ID" value={upi.id} />
                  {/* Mobile only: these app links do nothing on desktop */}
                  <div className="mt-4 space-y-2 lg:hidden">
                    <a href={gpayUri} className="block">
                      <Button variant="outline" className="w-full">Pay with Google Pay</Button>
                    </a>
                    <a href={phonepeUri} className="block">
                      <Button variant="outline" className="w-full">Pay with PhonePe</Button>
                    </a>
                    <a href={upiUri} className="block">
                      <Button className="w-full">Other UPI apps</Button>
                    </a>
                    <p className="text-xs text-muted-foreground text-center">
                      If the app doesn't open, copy the UPI ID above and paste it in your UPI app.
                    </p>
                  </div>
                </>
              )}
            </section>

            {/* Bank transfer */}
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h2 className="flex items-center gap-2 text-xl font-semibold">
                  <Landmark className="h-5 w-5 text-primary" /> Bank Transfer
                </h2>
                <span className="rounded-full bg-green-100 text-green-700 text-xs font-semibold px-3 py-1">
                  No charges
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">NEFT / IMPS / RTGS</p>
              {bankReady ? (
                <div>
                  <Row label="Account name" value={bank.accountName} />
                  <Row label="Account number" value={bank.accountNumber} />
                  <Row label="IFSC code" value={bank.ifsc} />
                  <Row label="Bank" value={bank.bankName} />
                  <Row label="Branch" value={bank.branch} />
                  <Row label="SWIFT code" value={bank.swift} />
                </div>
              ) : (
                <p className="text-sm text-muted-foreground py-4">
                  Bank details are being updated. Please use UPI or contact us on WhatsApp.
                </p>
              )}
            </section>

            {/* Razorpay */}
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h2 className="flex items-center gap-2 text-xl font-semibold">
                  <CreditCard className="h-5 w-5 text-primary" /> Card &amp; Other Methods
                </h2>
                <span className="rounded-full bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1">
                  Fees apply
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Credit card, debit card and net banking, through Razorpay's secure
                payment gateway. Transaction charges are applicable on these methods.
              </p>
              {gatewayReady ? (
                <a
                  href={razorpayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pay by Razorpay"
                  className="flex justify-center rounded-lg border border-border bg-white px-4 py-3 hover:shadow-md transition-shadow"
                >
                  <span className="flex items-center gap-3">
                    <img src="/payment/razorpay-mark.svg" alt="" className="h-9 w-auto" />
                    <span className="text-left leading-tight">
                      <span className="block font-semibold text-foreground">Pay by Razorpay</span>
                      <span className="block text-sm text-muted-foreground">Cards &amp; Netbanking</span>
                    </span>
                  </span>
                </a>
              ) : (
                <Button variant="outline" className="w-full" disabled>
                  Online payment coming soon
                </Button>
              )}
            </section>
          </div>

          <div className="mt-10 rounded-2xl bg-muted/50 p-6 text-center">
            <h3 className="font-semibold mb-1">After paying</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Please share the payment screenshot or transaction reference with us on WhatsApp so we can confirm it quickly.
            </p>
            <Button onClick={() => openWhatsApp("Hi KommonSpace, I have made the payment. Sharing the details here.")}>
              Share payment confirmation
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pay;
