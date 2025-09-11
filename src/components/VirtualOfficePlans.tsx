
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Check, Building, FileText, Users, Award, Crown, ArrowRight, Zap, CheckCircle } from "lucide-react";

type Plan = {
  name: string;
  icon: JSX.Element;
  badge?: {
    text: string;
    color: string;
  };
  priceYear: number;
  highlightColor: "primary" | "tertiary" | "secondary";
  features: Array<{
    text: string;
    highlight?: boolean;
  }>;
  notes?: string[];
  whatsappText: string;
  popular?: boolean;
};

const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const plans: Plan[] = [
  {
    name: "Starter",
    icon: <Building className="w-5 h-5" />,
    priceYear: 5999,
    highlightColor: "secondary",
    features: [
      { text: "Prime Business Address" },
      { text: "Mail Handling & Forwarding" },
      { text: "Live Receptionist" },
      { text: "Basic Call Answering" },
    ],
    whatsappText: "Hi, I'm interested in the Starter Plan (₹5,999/year) for virtual office services. Please provide more details.",
  },
  {
    name: "Professional",
    icon: <FileText className="w-5 h-5" />,
    priceYear: 8999,
    highlightColor: "secondary",
    badge: {
      text: "Popular",
      color: "bg-blue-100 text-blue-800"
    },
    popular: true,
    features: [
      { text: "Everything in Starter" },
      { text: "Company Registration Support", highlight: true },
      { text: "Bank Account Opening" },
      { text: "GST Registration" },
      { text: "Google My Business Listing" },
    ],
    notes: ["₹500 Stamp Paper Fee"],
    whatsappText: "Hi, I'm interested in the Professional Plan (₹8,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.",
  },
  {
    name: "Business",
    icon: <Award className="w-5 h-5" />,
    priceYear: 11999,
    highlightColor: "primary",
    badge: {
      text: "Best Value",
      color: "bg-primary/10 text-primary"
    },
    features: [
      { text: "Everything in Professional" },
      { text: "Dedicated Landline Number", highlight: true },
      { text: "Meeting Room: 2 hrs/month" },
      { text: "Mail Scanning & Forwarding" },
      { text: "Business Signage" },
    ],
    notes: ["₹500 Stamp Paper Fee"],
    whatsappText: "Hi, I'm interested in the Business Plan (₹11,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.",
  },
  {
    name: "Enterprise",
    icon: <Users className="w-5 h-5" />,
    priceYear: 14999,
    highlightColor: "tertiary",
    features: [
      { text: "Everything in Business" },
      { text: "Meeting Room: 4 hrs/month", highlight: true },
      { text: "Workstation Access: 40 hrs/month" },
      { text: "Dedicated Support" },
      { text: "Priority Booking" },
    ],
    notes: ["₹500 Stamp Paper Fee"],
    whatsappText: "Hi, I'm interested in the Enterprise Plan (₹14,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.",
  },
  {
    name: "Custom",
    icon: <Crown className="w-5 h-5" />,
    priceYear: 17999,
    highlightColor: "primary",
    badge: {
      text: "Premium",
      color: "bg-purple-100 text-purple-800"
    },
    features: [
      { text: "Everything in Enterprise" },
      { text: "Custom Office Solutions", highlight: true },
      { text: "Unlimited Meeting Room Access" },
      { text: "Dedicated Workspace" },
      { text: "24/7 Access" },
    ],
    notes: ["Custom pricing available", "Contact for details"],
    whatsappText: "Hi, I'm interested in a Custom Plan for virtual office services. Please provide more details.",
  },
];

const PlanCard = ({ plan }: { plan: Plan }) => {
  const monthly = Math.round(plan.priceYear / 12);
  const isPrimary = plan.highlightColor === "primary";
  const isTertiary = plan.highlightColor === "tertiary";

  const getCardStyles = () => {
    if (isPrimary) return 'border-primary/20 hover:border-primary/40';
    if (isTertiary) return 'border-tertiary/20 hover:border-tertiary/40';
    return 'border-gray-200 hover:border-gray-300';
  };

  const getHeaderStyles = () => {
    if (isPrimary) return 'bg-primary text-white';
    if (isTertiary) return 'bg-tertiary text-white';
    return 'bg-gray-200 text-gray-900';
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="h-full"
    >
      <div className={`relative h-full flex flex-col rounded-xl border ${getCardStyles()} overflow-hidden transition-all duration-300 ${plan.popular ? 'ring-2 ring-offset-2 ring-primary/30' : ''}`}>

        <div className={`px-6 py-6 ${getHeaderStyles()} rounded-t-xl`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2.5 rounded-lg ${isPrimary ? 'bg-white/20 text-white' : isTertiary ? 'bg-white/50 text-gray-900' : 'bg-gray-100 text-gray-900'} `}>
              {plan.icon}
            </div>
            {plan.badge && (
              <span className="px-3 py-1 text-xs font-semibold bg-white/20 backdrop-blur-sm rounded-full border border-gray-500">
                {plan.badge.text}
              </span>
            )}
          </div>
          
          <h3 className={`text-2xl font-bold ${isPrimary ? 'text-white' : isTertiary ? 'text-gray-900' : 'text-gray-900'}`}>
            {plan.name}
          </h3>
          
          <div className="mt-2 flex flex-col">
            <div className="flex items-baseline">
              <span className={`text-3xl font-bold ${isPrimary ? 'text-white' : isTertiary ? 'text-gray-900' : 'text-foreground'}`}>
                {formatINR(plan.priceYear)}
              </span>
              <span className={`ml-2 text-sm font-medium  ${isPrimary ? 'text-white' : isTertiary ? 'text-gray-900' : 'text-foreground'}`}>/year</span>
            </div>
            <p className={`text-sm ${isPrimary ? 'text-white' : isTertiary ? 'text-gray-900' : 'text-foreground'}`}>
              ≈ {formatINR(monthly)}/month
            </p>
            {plan.notes?.includes('Stamp Paper Fee') && (
              <span className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                + {plan.notes.find(n => n.includes('Stamp Paper Fee'))}
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 p-6 bg-white border-t border-gray-100 flex flex-col justify-between">
          <ul className="space-y-3.5 mb-6">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <CheckCircle 
                  className={`flex-shrink-0 mt-0.5 mr-3 h-5 w-5 ${
                    feature.highlight 
                      ? isPrimary 
                        ? 'text-primary' 
                        : isTertiary 
                          ? 'text-tertiary' 
                          : 'text-foreground'
                      : 'text-gray-400'
                  }`} 
                />
                <span className={`text-sm ${feature.highlight ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>
          
          {plan.notes && (
            <div className="mt-6 pt-5 border-t border-gray-100">
              {plan.notes.map((note, i) => (
                <p key={i} className="text-xs text-muted-foreground flex items-center">
                  <Zap className="w-3 h-3 mr-2 text-yellow-500" />
                  {note}
                </p>
              ))}
            </div>
          )}

          <Button 
            variant={isPrimary ? 'default' : isTertiary ? 'secondary' : 'outline'}
            size="lg"
            className={`w-full mt-6 font-medium ${isPrimary ? 'shadow-lg' : ''} ${isTertiary ? 'bg-tertiary hover:bg-tertiary/90' : ''}`}
            onClick={() => window.open(
              `https://wa.me/919633611224?text=${encodeURIComponent(plan.whatsappText)}`,
              "_blank"
            )}
          >
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

const VirtualOfficePlans = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-primary/20 px-4">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4">
            <Zap className="w-4 h-4 mr-2" />
            Flexible Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Choose Your Perfect Plan
          </h2>
          <p className="text-lg text-gray-700">
            Scale your business with our comprehensive virtual office solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VirtualOfficePlans;
