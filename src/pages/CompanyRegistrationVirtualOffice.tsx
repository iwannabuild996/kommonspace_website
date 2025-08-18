
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, FileText, Building, Clock, Shield, Users, ArrowRight, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const CompanyRegistrationVirtualOffice = () => {
  useEffect(() => {
    // SEO Meta Tags
    document.title = "How to Register a Company with Virtual Office in Kochi | Complete Guide 2024";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Complete step-by-step guide to register your company with a virtual office in Kochi. Legal compliance, documentation, and expert assistance for business registration in Kerala.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Complete step-by-step guide to register your company with a virtual office in Kochi. Legal compliance, documentation, and expert assistance for business registration in Kerala.';
      document.head.appendChild(meta);
    }

    // Keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'company registration Kochi, virtual office company registration, business registration Kerala, ROC registration Kochi, private limited company registration, virtual address company registration');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'company registration Kochi, virtual office company registration, business registration Kerala, ROC registration Kochi, private limited company registration, virtual address company registration';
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight md:leading-normal">
              How to Register a Company with <span className="text-primary">Virtual Office in Kochi</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Complete step-by-step guide to register your company using a virtual office address in Kochi. 
              Legal, compliant, and hassle-free business registration process.
            </p>
            <Button 
              onClick={scrollToPlans}
              size="lg" 
              className="border-2 border-tertiary bg-tertiary hover:bg-transparent text-black px-8 py-6 text-lg font-semibold rounded-full"
            >
              Start Registration Process
            </Button>
          </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Step-by-Step Company Registration Process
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
                    <p className="text-muted-foreground">Select our Professional Virtual Office plan (₹11,999/year) which includes complete company registration support and documentation assistance.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
                      <CardTitle className="text-lg">Name Approval (RUN)</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Apply for name reservation through MCA portal. We help you choose available names and submit RUN (Reserve Unique Name) application.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
                      <CardTitle className="text-lg">Digital Signature Certificate</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Obtain DSC for all directors. We guide you through the process and connect you with authorized DSC providers in Kochi.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">4</div>
                      <CardTitle className="text-lg">Director Identification Number</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Apply for DIN for all directors through MCA portal. We assist with form filing and documentation requirements.</p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">5</div>
                      <CardTitle className="text-lg">Memorandum & Articles</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Draft MOA and AOA with our virtual office address as registered office. Our legal team ensures compliance with MCA requirements.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">6</div>
                      <CardTitle className="text-lg">Form INC-32 Filing</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">File incorporation form with ROC Chennai (Kerala jurisdiction). Include all required documents with virtual office address proof.</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">7</div>
                      <CardTitle className="text-lg">Certificate of Incorporation</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Receive CIN (Corporate Identification Number) and Certificate of Incorporation. Your company is now legally registered!</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">8</div>
                      <CardTitle className="text-lg">Post-Registration Compliance</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Complete bank account opening, GST registration, and other compliance requirements using your virtual office address.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 bg-primary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Required Documents for Company Registration
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-white hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <FileText className="w-5 h-5 text-primary mr-2" />
                    Identity Proof
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• PAN Card of all directors</li>
                    <li>• Aadhaar Card of all directors</li>
                    <li>• Passport (for foreign directors)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Building className="w-5 h-5 text-primary mr-2" />
                    Address Proof
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Virtual office agreement</li>
                    <li>• NOC from virtual office provider</li>
                    <li>• Utility bill of virtual office</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Shield className="w-5 h-5 text-primary mr-2" />
                    Digital Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Digital Signature Certificate</li>
                    <li>• Director Identification Number</li>
                    <li>• Email ID and mobile number</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <FileText className="w-5 h-5 text-primary mr-2" />
                    Financial Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Bank statement of directors</li>
                    <li>• Capital arrangement proof</li>
                    <li>• ITR of directors (if applicable)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Users className="w-5 h-5 text-primary mr-2" />
                    Incorporation Forms
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Form INC-32 (SPICe+)</li>
                    <li>• Memorandum of Association</li>
                    <li>• Articles of Association</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white hover:shadow-lg transition-all">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Clock className="w-5 h-5 text-primary mr-2" />
                    Consent Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Consent of directors</li>
                    <li>• Declaration by professionals</li>
                    <li>• Subscriber's sheet</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline & Costs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Registration Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gray-200 rounded-lg">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">1-2</div>
                    <div>
                      <h4 className="font-semibold">Days 1-2: Name Approval</h4>
                      <p className="text-sm text-muted-foreground">RUN application and approval</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gray-200 rounded-lg">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">3-5</div>
                    <div>
                      <h4 className="font-semibold">Days 3-5: DSC & DIN</h4>
                      <p className="text-sm text-muted-foreground">Digital signature and director identification</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gray-200 rounded-lg">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">6-10</div>
                    <div>
                      <h4 className="font-semibold">Days 6-10: Documentation</h4>
                      <p className="text-sm text-muted-foreground">MOA, AOA preparation and filing</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gray-200 rounded-lg">
                    <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">10-15</div>
                    <div>
                      <h4 className="font-semibold">Days 10-15: Incorporation</h4>
                      <p className="text-sm text-muted-foreground">Certificate of incorporation issued</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Registration Costs</h3>
                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-primary">Complete Registration Package</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Government Fees</span>
                      <span className="font-semibold">₹4,000 - ₹8,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Professional Fees</span>
                      <span className="font-semibold">₹5,000 - ₹10,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Virtual Office (Annual)</span>
                      <span className="font-semibold">₹9,588</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>DSC & Other Charges</span>
                      <span className="font-semibold">₹2,000 - ₹3,000</span>
                    </div>
                    <hr />
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total Investment</span>
                      <span className="text-primary">₹20,588 - ₹30,588</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Why Choose Virtual Office for Company Registration?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center bg-white p-6 rounded-lg hover:shadow-lg transition-all">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">100% Legal</h3>
                <p className="text-muted-foreground text-sm">Fully compliant with MCA regulations and ROC requirements</p>
              </div>
              <div className="text-center bg-white p-6 rounded-lg hover:shadow-lg transition-all">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Prime Location</h3>
                <p className="text-muted-foreground text-sm">Prestigious Kakkanad address enhances business credibility</p>
              </div>
              <div className="text-center bg-white p-6 rounded-lg hover:shadow-lg transition-all">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Quick Setup</h3>
                <p className="text-muted-foreground text-sm">Faster registration process with expert assistance</p>
              </div>
              <div className="text-center bg-white p-6 rounded-lg hover:shadow-lg transition-all">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Expert Support</h3>
                <p className="text-muted-foreground text-sm">Dedicated team for end-to-end registration assistance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-lg">Is virtual office address legal for company registration?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Yes, virtual office addresses are completely legal and accepted by MCA for company registration in India when proper documentation is provided.</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-lg">Can I change registered office address later?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Yes, you can change the registered office address by filing appropriate forms with ROC and updating company documents.</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-lg">What is the minimum capital required?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">For private limited companies, there's no minimum capital requirement. You can start with as low as ₹1,000 authorized capital.</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardHeader>
                  <CardTitle className="text-lg">How long is the registration valid?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Company registration is permanent. However, you need to maintain annual compliance and renew your virtual office subscription.</p>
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
              Ready to Register Your Company in Kochi?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Get expert assistance for hassle-free company registration with our virtual office address
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={scrollToPlans}
                size="lg" 
                className="bg-white text-primary hover:bg-gray-100 px-8 py-6 text-lg font-semibold rounded-full"
              >
                Start Registration Now
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-tertiary bg-tertiary border-2 text-black hover:bg-white px-8 py-6 text-lg font-semibold rounded-full"
              >
                <Phone className="w-5 h-5" />
                Call Expert
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CompanyRegistrationVirtualOffice;
