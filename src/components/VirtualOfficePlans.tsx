
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Building, FileText, Users, Award, Crown } from "lucide-react";

type Plan = {
  name: string;
  icon: JSX.Element;
  badge?: string;
  priceYear: number; // INR
  highlightColor: "primary" | "tertiary" | "gray";
  features: string[];
  notes?: string[];
  whatsappText: string;
};

const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const plans: Plan[] = [
  {
    name: "Essential",
    icon: <Building className="w-8 h-8 text-gray-600" />,
    priceYear: 5999,
    highlightColor: "gray",
    features: [
      "Prime Location Address",
      "Live Reception Support",
      "Postage & Courier Handling",
    ],
    whatsappText:
      "Hi, I am interested in the Essential Plan (₹5,999/year) for virtual office services. Please provide more details.",
  },
  {
    name: "Standard",
    icon: <FileText className="w-8 h-8 text-gray-600" />,
    priceYear: 8999,
    highlightColor: "gray",
    features: [
      "Everything in Essential",
      "Company Registration Docs",
      "Bank Account Support",
      "Google Listing Assistance",
    ],
    notes: ["+ ₹500 Stamp Paper Fee"],
    whatsappText:
      "Hi, I am interested in the Standard Plan (₹8,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.",
  },
  {
    name: "Professional",
    icon: <Award className="w-8 h-8 text-primary-foreground" />,
    priceYear: 11999,
    highlightColor: "primary",
    badge: "Most Popular",
    features: [
      "Everything in Standard",
      "GST Registration",
      "Signage (Name Board)",
    ],
    notes: ["+ ₹500 Stamp Paper Fee"],
    whatsappText:
      "Hi, I am interested in the Professional Plan (₹11,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.",
  },
  {
    name: "Business Plus",
    icon: <Users className="w-8 h-8 text-tertiary" />,
    priceYear: 14999,
    highlightColor: "tertiary",
    features: [
      "Everything in Professional",
      "Local Landline Number",
      "Meeting Room: 2 hrs / month",
    ],
    notes: ["+ ₹500 Stamp Paper Fee"],
    whatsappText:
      "Hi, I am interested in the Business Plus Plan (₹14,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.",
  },
  {
    name: "Enterprise",
    icon: <Crown className="w-8 h-8 text-primary-foreground" />,
    priceYear: 17999,
    highlightColor: "primary",
    badge: "Best Value",
    features: [
      "Everything in Business Plus",
      "Meeting Room: 4 hrs / month",
      "Workstation Access: 40 hrs / month",
    ],
    notes: ["+ ₹500 Stamp Paper Fee"],
    whatsappText:
      "Hi, I am interested in the Enterprise Plan (₹17,999/year + ₹500 stamp paper fee) for virtual office services. Please provide more details.",
  },
];

const FeatureRow = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-start gap-3">
    <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
    <p className="text-sm text-foreground">{children}</p>
  </div>
);

const PlanCard = ({ plan }: { plan: Plan }) => {
  const monthly = Math.round(plan.priceYear / 12);

  const accentBg =
    plan.highlightColor === "primary"
      ? "bg-primary"
      : plan.highlightColor === "tertiary"
      ? "bg-tertiary/10"
      : "bg-gray-100";

  const priceColor =
    plan.highlightColor === "primary"
      ? "text-primary"
      : plan.highlightColor === "tertiary"
      ? "text-tertiary"
      : "text-gray-700";

  const isPrimary = plan.highlightColor === "primary";

  return (
    <Card
      className={
        "relative border-2  transition-all duration-300 bg-white hover:shadow-xl h-full flex flex-col" +
        (isPrimary
          ? " border-primary hover:border-primary/80 bg-gradient-to-br from-primary/5 to-white"
          : " border-border hover:border-primary/30")
      }
    >
      {plan.badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-semibold">
            {plan.badge}
          </span>
        </div>
      )}

      <CardHeader className={"text-center pb-6 min-h-48 " + (isPrimary ? "pt-8" : "") }>
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isPrimary ? "bg-primary" : accentBg}`}>
          {plan.icon}
        </div>
        <CardTitle className="text-xl font-bold text-foreground">{plan.name} Plan</CardTitle>
        <div className={`text-3xl font-bold mt-2 ${priceColor}`}>
          {formatINR(plan.priceYear)}
          <span className="text-lg text-muted-foreground">/year</span>
        </div>
        <p className="text-xs text-muted-foreground">≈ {formatINR(monthly)}/month</p>
        {plan.notes && (
          <div className="mt-2 flex flex-wrap gap-2 justify-center">
            {plan.notes.map((n, i) => (
              <span
                key={i}
                className="inline-flex items-center px-2 py-0.5 rounded-full bg-tertiary/20 text-foreground border border-tertiary/40 text-[11px] font-semibold shadow-sm"
              >
                {n}
              </span>
            ))}
          </div>
        )}
      </CardHeader>

      <CardContent className="flex flex-col justify-between grow">
        <div className="space-y-3">
          {plan.features.map((f, i) => (
            <FeatureRow key={i}>{f}</FeatureRow>
          ))}
        </div>

        <Button
          className={
            "w-full mt-6 py-4 border-2 text-sm font-semibold rounded-full transition-all duration-300 px-8 py-6 text-md font-semibold" +
            (isPrimary
              ? " border-2 border-primary bg-primary hover:bg-white hover:text-primary"
              : plan.highlightColor === "tertiary"
              ? " border-tertiary bg-tertiary text-black hover:bg-white hover:text-black"
              : " border-gray-900 bg-gray-900 text-white hover:bg-transparent hover:text-gray-900")
          }
          onClick={() =>
            window.open(
              `https://wa.me/919633611224?text=${encodeURIComponent(plan.whatsappText)}`,
              "_blank"
            )
          }
        >
          Choose {plan.name} Plan
        </Button>
      </CardContent>
    </Card>
  );
};

const VirtualOfficePlans = () => {
  return (
    <section id="virtual-office-plans" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Virtual Office Plan
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Comprehensive annual plans designed to grow with your business needs
          </p>
        </div>

        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VirtualOfficePlans;
