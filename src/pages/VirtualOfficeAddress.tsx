import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Users,
  Building2,
  Clock,
  MessageCircle,
  Instagram,
  Quote,
} from "lucide-react";
import { waUrl } from "@/lib/whatsapp";
import heroImg from "@/assets/hero.webp";

// Stand-alone landing page for the Google Ads Search campaign.
// Deliberately self-contained: it does NOT use the shared Navbar/Footer, so it
// carries no links to other pages on the site. Keep this page about the
// virtual office address and services only.

const TITLE = "Virtual Office Address in Kakkanad, Kochi | KommonSpace";
const DESCRIPTION =
  "A professional business address in Kakkanad, Kochi with live reception, mail and courier handling and a name board. Virtual office plan at an offer price of ₹9,000 per year.";

const WA_GENERAL = "Hi KommonSpace, I'd like to know more about your virtual office plans.";

const benefits = [
  {
    icon: MapPin,
    title: "Prime Kakkanad address",
    text: "A professional business address in Kakkanad, Kochi's IT and business hub, for your letterhead, website and visitors.",
  },
  {
    icon: Mail,
    title: "Mail and courier handling",
    text: "We receive your post and couriers and keep them safe until you collect them or ask us to forward them.",
  },
  {
    icon: Phone,
    title: "Live reception support",
    text: "A real person greets your visitors and handles calls and deliveries in your business name.",
  },
  {
    icon: Building2,
    title: "Name board",
    text: "Your business name displayed at the premises, so clients and couriers can find you.",
  },
  {
    icon: Users,
    title: "Meeting rooms and desks",
    text: "Need to meet a client or work for a few hours? Book a meeting room or a workstation when you need one.",
  },
  {
    icon: Clock,
    title: "Simple, annual plans",
    text: "Clear yearly pricing with no long contracts to decode. Start small and upgrade when you grow.",
  },
];

const PLAN = {
  name: "Standard",
  regularPriceYear: 12000,
  offerPriceYear: 9000,
  features: [
    "Prime location address",
    "Live reception support",
    "Postage and courier handling",
    "Name board",
    "Meeting room access (2 hr/month)",
  ],
  whatsappText:
    "Hi, I'm interested in the Standard virtual office plan at the offer price of ₹9,000/year (+ ₹800 documentation fee). Please share more details.",
};

// Set to true to show the testimonials section once the real quotes are filled in below.
const SHOW_TESTIMONIALS = false;

// Client testimonials shown on the page.
// Paste each person's own words into `quote` (exact text they sent, with their OK to publish).
// While no quote is filled in, the cards show just the person; once any quote is added,
// the section switches to a two-column testimonial layout automatically.
// Each entry: name, role (what they do), photo (optional, file in /public/clients/),
// instagram (profile handle, optional). Only show people who agreed to be listed.
// Entries with no name show the Instagram handle until the details are filled in.
type NotableClient = { name?: string; role?: string; quote?: string; photo?: string; instagram?: string };
const NOTABLE_CLIENTS: NotableClient[] = [  // quote: "..." goes in each entry below
  {
    name: "Junaiz VP",
    role: "Film artist and YouTuber.",
    quote: "",
    photo: "/clients/junaiz-vp.jpg",
    instagram: "junaiz.vp",
  },
  {
    name: "Ramees Ali",
    role: "Founder of Interval and Crav.",
    quote: "",
    photo: "/clients/ramees-ali.jpg",
    instagram: "ramees.ali__",
  },
  {
    name: "Jaseel S",
    role: "Founder of Lascade, an app marketing and distribution agency.",
    quote: "",
    photo: "/clients/jaseel-s.jpg",
    instagram: "jasu_sk",
  },
  {
    name: "Nabeel Aviyil",
    role: "Founder of Scholed Learning, funded through Manorama Online Elevate.",
    quote: "",
    photo: "/clients/nabeel-aviyil.jpg",
    instagram: "nabeel_scholed",
  },
];

// PREVIEW ONLY: placeholder quotes so the testimonial layout can be seen while running
// `npm run dev`. `import.meta.env.DEV` is false in production builds, so these never ship.
// Real quotes go in NOTABLE_CLIENTS above (they take priority over these).
const PREVIEW_QUOTES = [
  "Sample testimonial text for layout preview only. A short line about how the virtual office address helped the business.",
  "Sample testimonial text for layout preview only. This one is a little longer, to show how a longer quote wraps across several lines inside the card and still looks balanced next to the others.",
  "Sample testimonial text for layout preview only.",
  "Sample testimonial text for layout preview only. A medium-length placeholder describing reception, mail handling and a professional address.",
];
const CLIENTS_TO_SHOW: NotableClient[] = NOTABLE_CLIENTS.map((c, i) =>
  import.meta.env.DEV && !c.quote ? { ...c, quote: PREVIEW_QUOTES[i % PREVIEW_QUOTES.length] } : c
);

const faqs = [
  {
    q: "What is a virtual office?",
    a: "It gives your business a professional address and support services, such as reception, mail and courier handling, without renting a full office. You work from wherever suits you and use the space when you need it.",
  },
  {
    q: "Where is the address?",
    a: "Our centre is in Athani, Kakkanad, Kochi, close to Infopark and the main business area.",
  },
  {
    q: "How does mail and courier handling work?",
    a: "We receive letters and parcels addressed to your business, notify you on WhatsApp, and hold them for collection or forwarding.",
  },
  {
    q: "How quickly can I get started?",
    a: "Message us on WhatsApp, tell us about your business, and we will guide you through the plan and the simple paperwork.",
  },
  {
    q: "Can I visit the space before I decide?",
    a: "Yes. Message us and we will arrange a visit at a time that suits you.",
  },
];

const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const WhatsAppButton = ({
  text,
  label,
  className = "",
}: {
  text: string;
  label: string;
  className?: string;
}) => (
  <a
    href={waUrl(text)}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${className}`}
  >
    <MessageCircle className="h-5 w-5" />
    {label}
    <ArrowRight className="h-5 w-5" />
  </a>
);

const ClientAvatar = ({ photo, label, initials }: { photo?: string; label: string; initials: string }) => {
  const [failed, setFailed] = useState(false);
  if (photo && !failed) {
    return (
      <img
        src={photo}
        alt={label}
        onError={() => setFailed(true)}
        className="mb-5 h-40 w-40 rounded-full object-cover shadow-md ring-4 ring-primary/10"
        loading="lazy"
      />
    );
  }
  return (
    <div className="mb-5 flex h-40 w-40 items-center justify-center rounded-full bg-primary/10 text-4xl font-bold text-primary ring-4 ring-primary/10">
      {initials}
    </div>
  );
};

const VirtualOfficeAddress = () => {
  const hasQuotes = CLIENTS_TO_SHOW.some((c) => !!c.quote);

  return (
    <div className="min-h-screen bg-background text-gray-900">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="virtual office Kochi, virtual office Kakkanad, business address Kochi, mail handling, reception"
        />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`${window.location.origin}/virtual-office-kochi-address`} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${window.location.origin}/virtual-office-kochi-address`} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
      </Helmet>

      {/* Minimal header: logo + one action. No site navigation. */}
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <img
            src="/lovable-uploads/3c4001c2-6d41-4f8e-9912-0c9008f9b116.png"
            alt="KommonSpace"
            className="h-9 w-auto"
          />
          <a
            href={waUrl(WA_GENERAL)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-[#1ebe5b]"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              Virtual Office in Kakkanad, Kochi
            </span>
            <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              A professional business address in Kochi
            </h1>
            <p className="mb-6 text-lg text-gray-600">
              Get a prime Kakkanad address with live reception, mail and courier
              handling and a name board. Offer price ₹9,000 per year, about ₹750 per month.
            </p>
            <ul className="mb-8 space-y-2">
              {["Prime Kakkanad location", "Reception, mail and courier handling", "Meeting rooms and desks on request"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                    {t}
                  </li>
                )
              )}
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                text={WA_GENERAL}
                label="Chat with us on WhatsApp"
                className="bg-[#25D366] text-white hover:bg-[#1ebe5b]"
              />
              <a
                href="tel:+919633611224"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-6 py-3 font-semibold text-primary transition hover:bg-primary/5"
              >
                <Phone className="h-5 w-5" />
                Call +91 96336 11224
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={heroImg}
              alt="KommonSpace workspace in Kakkanad, Kochi"
              className="w-full rounded-2xl object-cover shadow-xl"
              loading="eager"
            />
          </motion.div>
        </div>
      </section>

      {/* Social proof strip */}
      <section className="border-y bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 text-center sm:grid-cols-3 sm:px-6">
          <div>
            <div className="text-3xl font-bold text-primary">500+</div>
            <div className="text-sm text-gray-600">Clients served</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">Kakkanad</div>
            <div className="text-sm text-gray-600">Kochi's business and IT hub</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">Fast setup</div>
            <div className="text-sm text-gray-600">Message us and get started</div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-3 text-3xl font-bold">What you get</h2>
            <p className="text-gray-600">
              Everything a business needs to look established and stay organised, without the cost of a full office.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (hidden until SHOW_TESTIMONIALS is true) */}
      {SHOW_TESTIMONIALS && (
        <section className="py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="mb-3 text-3xl font-bold">
                {hasQuotes ? "What our clients say" : "Trusted by 500+ clients"}
              </h2>
              <p className="text-gray-600">
                {hasQuotes
                  ? "Trusted by 500+ clients, including founders and creators who run their business from our address."
                  : "A few of the people who run their business from our address."}
              </p>
            </div>
            <div
              className={`grid grid-cols-1 gap-6 ${
                hasQuotes ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {CLIENTS_TO_SHOW.map((c, i) => {
                const label = c.name || (c.instagram ? `@${c.instagram}` : "");
                const initials = (c.name || c.instagram || "?")
                  .replace(/[^A-Za-z ]/g, "")
                  .split(" ")
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((w) => w[0].toUpperCase())
                  .join("") || "?";
                return (
                  <div
                    key={c.instagram || c.name || i}
                    className="flex flex-col items-center rounded-2xl border bg-white p-6 text-center shadow-sm"
                  >
                    <ClientAvatar photo={c.photo} label={label} initials={initials} />
                    {c.quote && (
                      <blockquote className="mb-4 text-gray-700">
                        <Quote className="mx-auto mb-2 h-6 w-6 text-primary/40" aria-hidden="true" />
                        <p className="italic">&ldquo;{c.quote}&rdquo;</p>
                      </blockquote>
                    )}
                    <div className="font-semibold">{label}</div>
                    {c.role && <div className="mt-1 text-sm text-gray-600">{c.role}</div>}
                    {c.instagram && (
                      <a
                        href={`https://www.instagram.com/${c.instagram}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                      >
                        <Instagram className="h-4 w-4" />
                        Instagram
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Plan */}
      <section id="plans" className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="mx-auto max-w-md px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="mb-3 text-3xl font-bold">Virtual office plan</h2>
            <p className="text-gray-600">Limited-time offer price. Message us to get started.</p>
          </div>
          <div className="relative flex flex-col rounded-2xl bg-primary p-8 text-white shadow-lg">
            <span className="absolute right-6 top-6 rounded-full bg-yellow-300 px-3 py-1 text-xs font-semibold text-yellow-900">
              Offer price
            </span>
            <h3 className="mb-2 text-xl font-semibold">{PLAN.name}</h3>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold">{formatINR(PLAN.offerPriceYear)}</span>
              <span className="text-lg text-white/70 line-through">
                {formatINR(PLAN.regularPriceYear)}
              </span>
            </div>
            <p className="mb-1 text-sm text-white/80">
              about {formatINR(Math.round(PLAN.offerPriceYear / 12))} per month, billed annually
            </p>
            <p className="mb-6 text-xs text-white/80">+ ₹800 one-time documentation fee</p>
            <ul className="mb-8 flex-1 space-y-3">
              {PLAN.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-300" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <WhatsAppButton
              text={PLAN.whatsappText}
              label="Get started on WhatsApp"
              className="bg-white text-primary hover:bg-gray-100"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-8 text-center text-3xl font-bold">Common questions</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group rounded-xl border bg-white p-5 shadow-sm">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  {q}
                </summary>
                <p className="mt-3 text-gray-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="bg-primary py-14 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="mb-3 text-3xl font-bold">Ready to get your Kochi address?</h2>
          <p className="mb-6 text-white/85">Message us on WhatsApp and we will reply with the details.</p>
          <WhatsAppButton
            text={WA_GENERAL}
            label="Chat with us on WhatsApp"
            className="bg-white text-primary hover:bg-gray-100"
          />
        </div>
      </section>

      {/* Minimal footer: address and contact only. */}
      <footer className="bg-gray-900 py-10 text-sm text-gray-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:justify-between">
          <div>
            <p className="mb-1 font-semibold text-white">KommonSpace</p>
            <p>
              Loomian Developers Pvt Ltd, 10/1744, 1st Floor, Sowbhagya Building,
              <br />
              Athani, Kakkanad, Kochi - 682030, Kerala
            </p>
          </div>
          <div>
            <p className="mb-1 font-semibold text-white">Contact</p>
            <a href="tel:+919633611224" className="hover:text-white">
              +91 96336 11224
            </a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl px-4 text-xs sm:px-6">
          &copy; {new Date().getFullYear()} KommonSpace. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default VirtualOfficeAddress;
