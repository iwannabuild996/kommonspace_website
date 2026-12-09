import { waUrl } from "@/lib/whatsapp";

// Floating WhatsApp chat button shown on every page (bottom-right).
// It is a real <a href="https://wa.me/..."> link so the existing Google Tag
// Manager WhatsApp click tracking ("Contact - wa") picks it up.
const FloatingWhatsApp = () => (
  <a
    href={waUrl("Hi KommonSpace, I'd like to know more about your virtual office plans.")}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with KommonSpace on WhatsApp"
    title="Chat with us on WhatsApp"
    className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 md:bottom-8 md:right-8"
  >
    <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden="true">
      <path d="M16.004 3C9.38 3 3.99 8.39 3.99 15.012c0 2.117.553 4.184 1.604 6.006L3.9 27.2a.6.6 0 0 0 .74.74l6.27-1.66a11.96 11.96 0 0 0 5.094 1.14h.005c6.622 0 12.012-5.39 12.012-12.012C28.02 8.39 22.627 3 16.004 3Zm0 21.924h-.004a9.94 9.94 0 0 1-5.07-1.388l-.364-.216-3.77.998 1.006-3.676-.237-.377a9.9 9.9 0 0 1-1.52-5.25c0-5.48 4.46-9.94 9.963-9.94 5.48 0 9.94 4.46 9.94 9.94 0 5.48-4.46 9.91-9.944 9.91Zm5.45-7.43c-.298-.15-1.765-.872-2.04-.97-.273-.1-.472-.15-.67.15-.2.298-.77.97-.944 1.17-.174.198-.348.223-.646.074-.298-.15-1.26-.464-2.4-1.48-.887-.79-1.486-1.767-1.66-2.065-.174-.298-.018-.46.13-.608.135-.134.298-.348.447-.522.15-.174.2-.298.298-.497.1-.198.05-.372-.025-.522-.075-.15-.67-1.616-.918-2.212-.242-.58-.487-.502-.67-.51l-.57-.01a1.1 1.1 0 0 0-.795.372c-.273.298-1.043 1.02-1.043 2.486 0 1.467 1.068 2.884 1.217 3.083.15.198 2.1 3.207 5.09 4.497.71.307 1.266.49 1.7.628.713.227 1.363.195 1.876.118.572-.085 1.765-.72 2.014-1.417.249-.696.249-1.293.174-1.417-.074-.124-.273-.198-.571-.348Z" />
    </svg>
  </a>
);

export default FloatingWhatsApp;
