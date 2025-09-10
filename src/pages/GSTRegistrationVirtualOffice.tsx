
import * as React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Check, FileText, Building, Clock, Shield, Users, Calculator, Phone, CreditCard, ArrowRight, Zap, BadgeCheck, FileCheck, Clock3, Mail, Home, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

const GSTRegistrationVirtualOffice = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>GST Registration with Virtual Office Address in Kochi | Complete Guide 2024</title>
        <meta
          name="description"
          content="Complete guide to GST registration using virtual office address in Kochi. GSTIN application, documentation, compliance, and expert assistance for business tax registration in Kerala."
        />
        <link rel="canonical" href={`${window.location.origin}/gst-registration-virtual-office`} />

        <meta property="og:title" content="GST Registration with Virtual Office Address in Kochi | Complete Guide 2024" />
        <meta property="og:description" content="Complete guide to GST registration using virtual office address in Kochi. GSTIN application, documentation, compliance, and expert assistance for business tax registration in Kerala." />
        <meta property="og:url" content={`${window.location.origin}/gst-registration-virtual-office`} />
        <meta name="twitter:title" content="GST Registration with Virtual Office Address in Kochi | Complete Guide 2024" />
        <meta name="twitter:description" content="Complete guide to GST registration using virtual office address in Kochi. GSTIN application, documentation, compliance, and expert assistance for business tax registration in Kerala." />
      </Helmet>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-transparent">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-tertiary/15 to-tertiary/10 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

          {/* Animated grid with Framer Motion */}
          <motion.svg
            className="absolute inset-0 w-full h-full text-primary/30"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              {/* Animate the grid itself instead of moving rect */}
              <motion.pattern
                id="grid"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
                animate={{ patternTransform: ["translate(0,0)", "translate(60,60)"] }}
                transition={{
                  duration: 40,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                <path
                  d="M 60 0 L 0 0 0 60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </motion.pattern>

              <radialGradient id="fade" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>

              <mask id="fade-mask" maskUnits="userSpaceOnUse">
                <rect width="100%" height="100%" fill="url(#fade)" />
              </mask>
            </defs>

            {/* Fixed rect covering whole area */}
            <rect
              width="100%"
              height="100%"
              fill="url(#grid)"
              mask="url(#fade-mask)"
            />
          </motion.svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-28 relative">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Zap className="w-4 h-4" />
              <span>Tax Registration</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              GST Registration with <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">Virtual Office</span>
            </motion.h1>

            <motion.p
              className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Get your business GST registered with our virtual office address in Kochi. Complete compliance, expert assistance, and a prestigious business address for your GSTIN.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button
                onClick={() => window.open('https://wa.me/919633611224?text=I want to register for GST with virtual office in Kochi', '_blank')}
                className="px-8 py-6 text-base font-semibold border-2 border-primary bg-primary hover:bg-transparent text-white hover:text-primary shadow-lg hover:shadow-primary/30 transition-all duration-300"
              >
                Start GST Registration
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                className="px-8 py-6 text-base font-semibold border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5"
              >
                <Phone className="mr-2 h-4 w-4" />
                +91 96336 11224
              </Button>
            </motion.div>

            <motion.div
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {[
                {
                  icon: <BadgeCheck className="w-6 h-6 text-primary" />,
                  text: '100% Compliance',
                  bg: 'bg-white/40',
                  border: 'border-gray-200',
                  iconBg: 'bg-tertiary/20',
                  iconColor: 'text-primary'
                },
                {
                  icon: <Clock3 className="w-6 h-6 text-primary" />,
                  text: '3-5 Days Process',
                  bg: 'bg-white/40',
                  border: 'border-gray-200',
                  iconBg: 'bg-tertiary/20',
                  iconColor: 'text-primary'
                },
                {
                  icon: <FileCheck className="w-6 h-6 text-primary" />,
                  text: 'Expert Assistance',
                  bg: 'bg-white/40',
                  border: 'border-gray-200',
                  iconBg: 'bg-tertiary/20',
                  iconColor: 'text-primary'
                },
                {
                  icon: <Shield className="w-6 h-6 text-primary" />,
                  text: 'Lifetime Support',
                  bg: 'bg-white/40',
                  border: 'border-gray-200',
                  iconBg: 'bg-tertiary/20',
                  iconColor: 'text-primary'
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className={`p-4 rounded-xl ${item.bg} ${item.border} border backdrop-blur-sm hover:shadow-md transition-all`}
                  whileHover={{ y: -4 }}
                >
                  <div className={`w-10 h-10 ${item.iconBg} ${item.iconColor} rounded-lg flex items-center justify-center mb-3 mx-auto`}>
                    {React.cloneElement(item.icon, { className: 'w-5 h-5' })}
                  </div>
                  <span className="text-sm font-medium text-gray-800">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* GST Registration Process */}
      <section className="py-16 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple GST Registration Process
            </h2>
            <p className="text-lg text-muted-foreground">
              We've streamlined the GST registration into easy, manageable steps with our virtual office solution.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  step: 1,
                  title: "Choose Virtual Office Plan",
                  description: "Select our Professional plan (₹11,999/year) that includes GST registration assistance and virtual office address for GSTIN application.",
                  icon: <Building className="w-5 h-5 text-primary" />
                },
                {
                  step: 2,
                  title: "Gather Required Documents",
                  description: "Collect PAN card, Aadhaar, virtual office agreement, business registration certificate, and bank account details.",
                  icon: <FileText className="w-5 h-5 text-primary" />
                },
                {
                  step: 3,
                  title: "Create GST Portal Account",
                  description: "Register on GST portal using your PAN and mobile number. Verify through OTP and create login credentials.",
                  icon: <Shield className="w-5 h-5 text-primary" />
                },
                {
                  step: 4,
                  title: "Fill GST REG-01 Form",
                  description: "Complete the online application form with business details, virtual office address, and promoter information.",
                  icon: <FileText className="w-5 h-5 text-primary" />
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
                    <CardHeader className="flex flex-row items-start space-x-4 pb-2">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        {item.icon}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                            {item.step}
                          </div>
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="space-y-6">
              {[
                {
                  step: 5,
                  title: "Upload Documents",
                  description: "Upload scanned copies of all required documents including virtual office NOC and address proof documents.",
                  icon: <FileText className="w-5 h-5 text-primary" />
                },
                {
                  step: 6,
                  title: "Submit Application",
                  description: "Review all details, make payment if applicable, and submit the application. Get ARN (Application Reference Number).",
                  icon: <Check className="w-5 h-5 text-primary" />
                },
                {
                  step: 7,
                  title: "Verification Process",
                  description: "GST officer may conduct physical verification of virtual office address. We handle this on your behalf.",
                  icon: <Shield className="w-5 h-5 text-primary" />
                },
                {
                  step: 8,
                  title: "Receive GSTIN",
                  description: "Get your 15-digit GSTIN certificate and login credentials for GST portal. Start filing returns and compliance.",
                  icon: <BadgeCheck className="w-5 h-5 text-primary" />
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all hover:shadow-lg">
                    <CardHeader className="flex flex-row items-start space-x-4 pb-2">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        {item.icon}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                            {item.step}
                          </div>
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GST Registration Types */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Types of GST Registration Available
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose the right GST registration type based on your business needs and turnover.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Regular GST Registration",
                description: "For businesses with turnover above ₹40 lakhs (₹20 lakhs for special states)",
                icon: <Building className="w-6 h-6 text-primary" />,
                features: [
                  "Monthly returns filing",
                  "Input tax credit available",
                  "Interstate supply allowed",
                  "All business activities covered"
                ]
              },
              {
                title: "Composition Scheme",
                description: "For small businesses with turnover up to ₹1.5 crores (₹75 lakhs for special states)",
                icon: <Calculator className="w-6 h-6 text-primary" />,
                features: [
                  "Quarterly returns filing",
                  "Limited input tax credit",
                  "No interstate supply",
                  "Lower tax rates"
                ]
              },
              {
                title: "Casual Taxable Person",
                description: "For businesses operating seasonally or occasionally in a state",
                icon: <Users className="w-6 h-6 text-primary" />,
                features: [
                  "Valid for 90 days (extendable)",
                  "Advance tax deposit required",
                  "Ideal for exhibitions or trade fairs",
                  "Regular compliance required"
                ]
              }
            ].map((type, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="h-full border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                      {type.icon}
                    </div>
                    <CardTitle className="text-xl">{type.title}</CardTitle>
                    <p className="text-muted-foreground text-sm">{type.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {type.features.map((feature, j) => (
                        <li key={j} className="flex items-start">
                          <Check className="w-4 h-4 text-primary mt-1 mr-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
                onClick={() =>
                  window.open(
                    `https://wa.me/919633611224?`,
                    "_blank"
                  )
                }
                size="lg"
                className="bg-white text-primary hover:bg-gray-100 px-8 py-6 text-md font-semibold rounded-full"
              >
                Start GST Registration
              </Button>
              <Button
                size="lg"
                className="border-tertiary bg-tertiary text-black hover:bg-white px-8 py-6 text-md font-semibold rounded-full"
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
