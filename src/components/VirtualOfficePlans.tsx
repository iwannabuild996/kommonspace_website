import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, Phone, Mail, FileText, Building2, BadgeCheck } from "lucide-react";

type Plan = {
  name: string;
  priceYear: number;
  highlightColor: "primary" | "secondary" | "tertiary";
  features: string[];
  notes?: string[];
  whatsappText: string;
  addOns?: Array<{
    name: string;
    price: number;
  }>;
};

const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const plans: Plan[] = [
  {
    name: "STANDARD PLAN",
    priceYear: 8999,
    highlightColor: "primary",
    features: [
      "Prime Location Address",
      "Live Reception Support",
      "Postage & Courier Handling",
      "Company Registration Documents",
      "Bank Account Support ",
      "Temporary Name Board"
    ],
    notes: ["₹500 Stamp Paper Fee"],
    whatsappText: "Hi, I'm interested in the Standard Plan (₹8,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.",
    addOns: [
      {
        name: "GST Registration Docs + Name Board",
        price: 2000
      },
      {
        name: "Import Export Code (IEC) Docs",
        price: 2000
      },
      {
        name: "FSSAI & Legal Metrology Docs",
        price: 2000
      }
    ]
  }
];

const FeatureIcon = ({ index }: { index: number }) => {
  const icons = [
    <MapPin key="map" className="w-5 h-5 text-primary" />,
    <Phone key="phone" className="w-5 h-5 text-primary" />,
    <Mail key="mail" className="w-5 h-5 text-primary" />,
    <FileText key="file" className="w-5 h-5 text-primary" />,
    <Building2 key="building" className="w-5 h-5 text-primary" />
  ];
  return icons[index % icons.length];
};

const PlanCard = ({ plan }: { plan: Plan }) => {
  const monthly = Math.round(plan.priceYear / 12);

  return (
    <div id="pricing" className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="h-full"
      >
        <div className="relative h-full flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-lg bg-white">
          {/* Left Side - Plan Overview */}
          <div className="w-full md:w-5/12 bg-gradient-to-br from-primary to-primary/90 text-white p-8 flex flex-col">
            <div className="flex-1">
              <div className="mb-8 flex items-center justify-center">
                <div className="flex-1">
                  <div className="flex items-baseline mb-1">
                    <span className="text-4xl font-bold">{formatINR(plan.priceYear)}</span>
                  </div>
                  <p className="text-sm opacity-90">
                    ≈ {formatINR(monthly)}/month (billed annually)
                  </p>
                  {plan.notes && (
                    <div className="mt-3 inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-medium bg-yellow-100 text-yellow-800">
                      <span className="mr-1">+</span> {plan.notes.find(n => n.includes('Stamp Paper Fee'))}
                    </div>
                  )}
                </div>
                <BadgeCheck className="w-8 h-8 text-yellow-300" />
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2 flex items-center">
                    What's Included:
                  </h4>
                  <ul className="space-y-3 mt-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="flex-shrink-0 mt-0.5 mr-3 h-5 w-5 text-green-300" />
                        <span className="opacity-95">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/919633611224?text=${encodeURIComponent(plan.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-primary font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
            >
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>

          {/* Right Side - Add-ons */}
          <div className="w-full md:w-7/12 p-5 sm:p-8 bg-gradient-to-br from-primary/20 to-white">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Enhance Your Plan</h3>
              <p className="text-gray-600 mb-6">Add these professional services to get the most out of your virtual office</p>

              <div className="grid gap-5">
                {plan.addOns?.map((addOn, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="group p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-start">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary mr-4">
                        <FeatureIcon index={index} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className=" font-semibold text-gray-900">{addOn.name}</h4>
                          <span className="text-sm font-bold text-primary">+{formatINR(addOn.price)}/year</span>
                        </div>
                        <a 
                          href={`https://wa.me/919633611224?text=${encodeURIComponent(`Hi, I'm interested in adding ${addOn.name} (${formatINR(addOn.price)}/year) to my Virtual Office Plan.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                        >
                          Add to plan
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const VirtualOfficePlans = () => {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 text-sm font-semibold text-primary bg-primary/10 rounded-full mb-4">
            Virtual Office Solution
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Professional Business Presence
          </h2>
          <p className="text-lg text-gray-600">
            Establish your business with a prestigious address and essential services to build credibility and streamline operations.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl blur-2xl opacity-50"></div>
          <div className="relative">
            {plans.map((plan, index) => (
              <PlanCard key={index} plan={plan} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualOfficePlans;
