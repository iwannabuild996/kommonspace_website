import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Refund Policy | KommonSpace</title>
        <meta
          name="description"
          content="Read our Refund Policy to understand our refund policy for our virtual office services."
        />
        <link rel="canonical" href={`${window.location.origin}/refund-policy`} />
        <meta property="og:title" content="Refund Policy | KommonSpace" />
        <meta property="og:description" content="Read our Refund Policy to understand our refund policy for our virtual office services." />

        <meta property="og:url" content={`${window.location.origin}/refund-policy`} />

        <meta name="twitter:title" content="Refund Policy | KommonSpace" />
        <meta name="twitter:description" content="Read our Refund Policy to understand our refund policy for our virtual office services." />
      </Helmet>
      <Navbar />

      <div className="container mx-auto px-4 py-28">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-foreground">Refund Policy</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Overview</h2>
            <p>
              Thank you for choosing KommonSpace Virtual Gateway ("we", "our", or "us").
              Please read this Refund Policy carefully before purchasing or subscribing to any of our services.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">2. No Refund Policy</h2>
            <p>
              All payments made for our services are final and non-refundable.
              Once a payment is completed, we do not offer refunds under any circumstances, including but not limited to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Change of mind after purchase</li>
              <li>Partial use or non-use of the service</li>
              <li>Delays caused by incomplete or incorrect documentation from the customer</li>
              <li>Early cancellation during an active billing period</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">3. Scope of Services</h2>
            <h3 className="text-xl font-medium mt-6 mb-3">Virtual Office Services</h3>
            <p>
              Payments for virtual office plans (including address usage for company/GST registration, mail handling, call reception, and related services)
              are non-refundable once processed.
            </p>

            <h3 className="text-xl font-medium mt-6 mb-3">Managed Office Setup</h3>
            <p>
              Payments related to managed office solutions (including deposits, setup fees, or monthly service fees) are also strictly non-refundable once paid.
              Any changes to service requirements after payment will be treated as a new request and may incur additional charges.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Billing Cycles and Cancellations</h2>
            <p>
              Services are billed as per the agreed billing cycle. If you wish to discontinue, please provide notice as per your agreement.
              Cancellation will stop future billing after the current cycle ends; however, no refund will be issued for the ongoing cycle.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Exceptions</h2>
            <p>
              There are no exceptions to this policy unless mandated by applicable law. If a refund is required by law, it will be processed in accordance with the legal provisions.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Contact Us</h2>
            <p className="mb-8">
              For any questions regarding this policy, please contact:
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

export default RefundPolicy;
