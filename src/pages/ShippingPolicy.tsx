import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const ShippingPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Shipping Policy | KommonSpace</title>
        <meta
          name="description"
          content="Read our Shipping Policy to understand our shipping and delivery policy for our virtual office services."
        />
        <link rel="canonical" href={`${window.location.origin}/shipping-policy`} />
        <meta property="og:title" content="Shipping Policy | KommonSpace" />
        <meta property="og:description" content="Read our Shipping Policy to understand our shipping and delivery policy for our virtual office services." />

        <meta property="og:url" content={`${window.location.origin}/shipping-policy`} />

        <meta name="twitter:title" content="Shipping Policy | KommonSpace" />
        <meta name="twitter:description" content="Read our Shipping Policy to understand our shipping and delivery policy for our virtual office services." />
      </Helmet>
      <Navbar />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-foreground">Shipping and Delivery Policy</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Overview</h2>
            <p>
              This Shipping and Delivery Policy explains how KommonSpace Virtual Gateway ("we", "our", or "us") fulfills delivery of digital and physical items related to our services.
              Please read this policy together with our Terms of Service and Privacy Policy.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">2. Digital Deliverables</h2>
            <p>
              For services that result in digital deliverables (e.g., virtual office registration confirmation, digital agreements, invoices, and communications),
              delivery will be made to the registered email address provided at checkout.
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Delivery timeline: within <strong>3 working days</strong> from receipt of payment and required documents.</li>
              <li>You are responsible for ensuring your email address is accurate and accessible.</li>
              <li>If you do not receive your deliverables within the stated timeframe, please check your spam folder and then contact us.</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">3. Physical Deliverables</h2>
            <p>
              Certain services may involve physical documents (e.g., signed agreements, statutory registration documents, or compliance letters).
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Delivery region: <strong>Across India only</strong>.</li>
              <li>Delivery timeline: within <strong>10 working days</strong> from confirmation of issuance/availability and receipt of payment.</li>
              <li>Courier partners: We use reputed carriers; tracking details will be shared when available.</li>
              <li>Delivery attempts: If delivery fails due to incorrect address or unavailability, re-delivery charges may apply.</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Service Scope</h2>
            <h3 className="text-xl font-medium mt-6 mb-3">Virtual Office</h3>
            <p>
              Digital items include onboarding confirmation, invoice, and digital agreements. Physical items, if applicable, may include statutory letters or compliance acknowledgements.
            </p>
            <h3 className="text-xl font-medium mt-6 mb-3">Managed Office Setup</h3>
            <p>
              Digital items include proposals, MoUs, and invoices. Physical items may include signed hard copies of agreements or access credentials where mandated.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">5. International Delivery</h2>
            <p>
              We <strong>do not offer delivery outside India</strong> for physical documents. Digital deliverables may be sent to international email addresses, subject to applicable laws and verification.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Delays and Force Majeure</h2>
            <p>
              Delivery timelines are estimates. Delays may occur due to public holidays, government processing, courier constraints, or events beyond our control.
              We will make reasonable efforts to keep you informed of significant delays.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">7. Contact Us</h2>
            <p className="mb-8">
              For shipping-related queries, please contact:
              <br />Email: hello@kommonspace.com
              <br />Address: 10/1744, 1st Floor, Sowbhagya building, Athani, Kakkanad, Kochi, 682030
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ShippingPolicy;
