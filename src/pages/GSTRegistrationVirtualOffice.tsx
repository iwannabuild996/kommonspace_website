
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, FileText, Building, Clock, Shield, Users, Calculator, Phone, CreditCard } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const GSTRegistrationVirtualOffice = () => {
  useEffect(() => {
    // SEO Meta Tags
    document.title = "GST Registration with Virtual Office Address in Kochi | Complete Guide 2024";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Complete guide to GST registration using virtual office address in Kochi. GSTIN application, documentation, compliance, and expert assistance for business tax registration in Kerala.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Complete guide to GST registration using virtual office address in Kochi. GSTIN application, documentation, compliance, and expert assistance for business tax registration in Kerala.';
      document.head.appendChild(meta);
    }

    // Keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'GST registration Kochi, virtual office GST registration, GSTIN Kerala, GST registration virtual address, business tax registration Kochi, GST compliance Kerala');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'GST registration Kochi, virtual office GST registration, GSTIN Kerala, GST registration virtual address, business tax registration Kochi, GST compliance Kerala';
      document.head.appendChild(meta);
    }
  }, []);

  const scrollToPlans = () => {
    const plansSection = document.getElementById('contact');
    plansSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-white to-primary/20 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              GST Registration with <span className="text-primary">Virtual Office Address in Kochi</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Get your GSTIN using our virtual office address in Kochi. Fully compliant GST registration 
              process with expert guidance and complete documentation support.
            </p>
            <Button 
              onClick={scrollToPlans}
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-full"
            >
              Start GST Registration
            </Button>
          </div>
        </div>
      </section>

      {/* GST Registration Steps */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              GST Registration Process with Virtual Office
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">1</div>
                      <CardTitle className="text-lg">Choose Virtual Office Plan</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Select our Professional plan (₹11,999/year) that includes GST registration assistance and virtual office address for GSTIN application.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
                      <CardTitle className="text-lg">Gather Required Documents</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Collect PAN card, Aadhaar, virtual office agreement, business registration certificate, and bank account details.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
                      <CardTitle className="text-lg">Create GST Portal Account</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Register on GST portal using your PAN and mobile number. Verify through OTP and create login credentials.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">4</div>
                      <CardTitle className="text-lg">Fill GST REG-01 Form</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Complete the online application form with business details, virtual office address, and promoter information.</p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">5</div>
                      <CardTitle className="text-lg">Upload Documents</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Upload scanned copies of all required documents including virtual office NOC and address proof documents.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">6</div>
                      <CardTitle className="text-lg">Submit Application</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Review all details, make payment if applicable, and submit the application. Get ARN (Application Reference Number).</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">7</div>
                      <CardTitle className="text-lg">Verification Process</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">GST officer may conduct physical verification of virtual office address. We handle this on your behalf.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">8</div>
                      <CardTitle className="text-lg">Receive GSTIN</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Get your 15-digit GSTIN certificate and login credentials for GST portal. Start filing returns and compliance.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GST Registration Types */}
      <section className="py-16 bg-primary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Types of GST Registration Available
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-white hover:shadow-lg transition-all border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Building className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Regular GST Registration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">For businesses with turnover above ₹40 lakhs (₹20 lakhs for special states)</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Monthly returns filing</li>
                    <li>• Input tax credit available</li>
                    <li>• Interstate supply allowed</li>
                    <li>• All business activities covered</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white hover:shadow-lg transition-all border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Composition Scheme</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">For small businesses with turnover up to ₹1.5 crores</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Quarterly returns filing</li>
                    <li>• Lower tax rates</li>
                    <li>• No input tax credit</li>
                    <li>• Limited to intrastate supply</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white hover:shadow-lg transition-all border-2 border-transparent hover:border-primary/20">
                <CardHeader>
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Voluntary Registration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">For businesses below turnover threshold but want GST benefits</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Input tax credit available</li>
                    <li>• Better credibility</li>
                    <li>• Interstate business possible</li>
                    <li>• Enhanced business opportunities</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Documents Required for GST Registration
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <FileText className="w-5 h-5 text-primary mr-2" />
                    Identity Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• PAN Card (Mandatory)</li>
                    <li>• Aadhaar Card</li>
                    <li>• Passport (for NRIs)</li>
                    <li>• Voter ID (if applicable)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Building className="w-5 h-5 text-primary mr-2" />
                    Business Proof
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Business registration certificate</li>
                    <li>• Partnership deed</li>
                    <li>• MOA & AOA (for companies)</li>
                    <li>• Shop & establishment license</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Shield className="w-5 h-5 text-primary mr-2" />
                    Address Proof
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Virtual office agreement</li>
                    <li>• NOC from office provider</li>
                    <li>• Electricity bill of office</li>
                    <li>• Property tax receipt</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <CreditCard className="w-5 h-5 text-primary mr-2" />
                    Financial Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Bank account statement</li>
                    <li>• Bank account opening letter</li>
                    <li>• Cancelled cheque</li>
                    <li>• Financial projections</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline & Fees */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">GST Registration Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">1</div>
                    <div>
                      <h4 className="font-semibold">Day 1: Application Submission</h4>
                      <p className="text-sm text-muted-foreground">Complete form filling and document upload</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">2-7</div>
                    <div>
                      <h4 className="font-semibold">Days 2-7: Processing</h4>
                      <p className="text-sm text-muted-foreground">Department verification and document review</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">7-15</div>
                    <div>
                      <h4 className="font-semibold">Days 7-15: Verification</h4>
                      <p className="text-sm text-muted-foreground">Physical verification (if required)</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">15-30</div>
                    <div>
                      <h4 className="font-semibold">Days 15-30: Approval</h4>
                      <p className="text-sm text-muted-foreground">GSTIN certificate issued</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">GST Registration Fees</h3>
                <Card className="border-2 border-primary/20 bg-white">
                  <CardHeader>
                    <CardTitle className="text-primary">Complete GST Registration Package</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Government Fees</span>
                      <span className="font-semibold text-green-600">FREE</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Professional Assistance</span>
                      <span className="font-semibold">₹2,000 - ₹5,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Virtual Office (Annual)</span>
                      <span className="font-semibold">₹9,588</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Documentation Support</span>
                      <span className="font-semibold">₹1,000</span>
                    </div>
                    <hr />
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total Cost</span>
                      <span className="text-primary">₹12,588 - ₹15,588</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      * Government fees for GST registration are completely free
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Benefits of GST Registration with Virtual Office
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Input Tax Credit</h3>
                <p className="text-muted-foreground text-sm">Claim ITC on business purchases and reduce tax liability</p>
              </div>
              <div className="text-center p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Business Credibility</h3>
                <p className="text-muted-foreground text-sm">Enhanced credibility with GSTIN for B2B transactions</p>
              </div>
              <div className="text-center p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Legal Compliance</h3>
                <p className="text-muted-foreground text-sm">Meet statutory requirements for business operations</p>
              </div>
              <div className="text-center p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Interstate Business</h3>
                <p className="text-muted-foreground text-sm">Conduct business across states with GST compliance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              GST Registration FAQs
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-l-4 border-l-primary bg-white">
                <CardHeader>
                  <CardTitle className="text-lg">Can I use virtual office address for GST registration?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Yes, virtual office addresses are accepted for GST registration provided you have proper documentation and NOC from the office provider.</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary bg-white">
                <CardHeader>
                  <CardTitle className="text-lg">Is physical verification required?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">GST officers may conduct physical verification in some cases. We handle this process and ensure compliance on your behalf.</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary bg-white">
                <CardHeader>
                  <CardTitle className="text-lg">What if my application is rejected?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">We provide complete support to address rejection reasons and help you reapply with correct documentation and compliance.</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary bg-white">
                <CardHeader>
                  <CardTitle className="text-lg">Can I change my business address later?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Yes, you can update your business address by filing an amendment on the GST portal and updating relevant documents.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Get Your GSTIN with Virtual Office in Kochi
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Complete GST registration assistance with expert guidance and virtual office address
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={scrollToPlans}
                size="lg" 
                className="bg-white text-primary hover:bg-gray-100 px-8 py-6 text-lg font-semibold rounded-full"
              >
                Start GST Registration
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-tertiary bg-tertiary text-black hover:bg-white px-8 py-6 text-lg font-semibold rounded-full"
              >
                <Phone className="w-5 h-5 mr-2" />
                Get Expert Help
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GSTRegistrationVirtualOffice;
