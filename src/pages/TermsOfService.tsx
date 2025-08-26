import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Terms of Service | KommonSpace</title>
        <meta
          name="description"
          content="Read our Terms of Service to understand our terms and conditions for using our virtual office services."
        />
        <link rel="canonical" href={`${window.location.origin}/terms-of-service`} />
        <meta property="og:title" content="Terms of Service | KommonSpace" />
        <meta property="og:description" content="Read our Terms of Service to understand our terms and conditions for using our virtual office services." />

        <meta property="og:url" content={`${window.location.origin}/terms-of-service`} />

        <meta name="twitter:title" content="Terms of Service | KommonSpace" />
        <meta name="twitter:description" content="Read our Terms of Service to understand our terms and conditions for using our virtual office services." />
      </Helmet>
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-foreground">Terms of Service</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Agreement to Terms</h2>
            <p>
              These Terms of Service constitute a legally binding agreement made between you and KommonSpace Virtual Gateway ("we," "us," or "our"), concerning your access to and use of our website and virtual office services.
            </p>
            <p>
              You agree that by accessing our website and services, you have read, understood, and agree to be bound by all of these Terms of Service. If you do not agree with all of these terms, you are prohibited from using the website and services and must discontinue use immediately.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">2. Services</h2>
            <p>
              KommonSpace Virtual Gateway provides virtual office services, including but not limited to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Business address services</li>
              <li>Mail handling and forwarding</li>
              <li>Company registration assistance</li>
              <li>GST registration assistance</li>
              <li>Bank account opening assistance</li>
              <li>Other business support services</li>
            </ul>
            <p>
              The specific services available to you depend on the plan you select and pay for.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">3. Subscription and Payment</h2>
            <p>
              Our services are offered on a subscription basis. You agree to pay all fees associated with your selected plan. All fees are in Indian Rupees and are non-refundable except as expressly provided in these Terms.
            </p>
            <p>
              We reserve the right to change our prices at any time. If we change our prices, we will provide notice of the change on the website or by email, at our option, at least 30 days before the change is effective.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Use of Services</h2>
            <h3 className="text-xl font-medium mt-6 mb-3">Permitted Use</h3>
            <p>
              You may use our services for legitimate business purposes only. You agree not to use our services:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>For any illegal purpose or in violation of any local, state, national, or international law</li>
              <li>To violate or encourage others to violate the rights of third parties</li>
              <li>To engage in, promote, or encourage illegal activity</li>
              <li>For any fraudulent or deceptive practices</li>
              <li>To impersonate any person or entity</li>
            </ul>
            
            <h3 className="text-xl font-medium mt-6 mb-3">Prohibited Mail</h3>
            <p>
              You agree not to use our address services to receive:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Illegal substances or items</li>
              <li>Hazardous materials</li>
              <li>Perishable items</li>
              <li>Cash or currency</li>
              <li>Items of unusual value</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Intellectual Property</h2>
            <p>
              The website, its original content, features, and functionality are owned by KommonSpace Virtual Gateway and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">6. User Representations</h2>
            <p>
              By using our services, you represent and warrant that:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>You have the legal capacity to enter into these Terms</li>
              <li>You are at least 18 years old</li>
              <li>You will not access the website through automated or non-human means</li>
              <li>You will not use the website for any illegal or unauthorized purpose</li>
              <li>Your use of the services will not violate any applicable law or regulation</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">7. Term and Termination</h2>
            <p>
              These Terms shall remain in full force and effect while you use our services. We may terminate or suspend your access to our services immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach these Terms.
            </p>
            <p>
              Upon termination, your right to use our services will immediately cease. All provisions of these Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">8. Limitation of Liability</h2>
            <p>
              In no event shall KommonSpace Virtual Gateway, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Your access to or use of or inability to access or use our services</li>
              <li>Any conduct or content of any third party on our services</li>
              <li>Any content obtained from our services</li>
              <li>Unauthorized access, use, or alteration of your transmissions or content</li>
            </ul>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">9. Disclaimer</h2>
            <p>
              Our services are provided on an "AS IS" and "AS AVAILABLE" basis. We disclaim all warranties of any kind, whether express or implied, including but not limited to the implied warranties of merchantability, fitness for a particular purpose, and non-infringement.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">10. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">11. Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
            </p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">12. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at:
            </p>
            <p className="mb-8">
              Email: terms@kommonspace.com<br />
              Address: 10/1744, 1st Floor, Sowbhagya building, Athani, Kakkanad, Kochi, 682030
            </p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default TermsOfService;
