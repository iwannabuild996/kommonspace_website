import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "Can I use the virtual office address for company registration?",
    answer: "Yes, our virtual office address is fully compliant for company registration, GST registration, and bank account opening. We provide all necessary documentation to support your business needs."
  },
  {
    question: "How quickly can I get started?",
    answer: "You can start using your virtual office address immediately after signing up. We'll have everything set up within 24 hours. Our onboarding process is quick and seamless."
  },
  {
    question: "What happens to my mail?",
    answer: "We collect all your mail and packages, notify you instantly, and you can either pick them up or have them forwarded to your preferred address. You'll receive digital scans of your mail upon request."
  },
  {
    question: "Is there a contract period?",
    answer: "Our virtual office plans are flexible with monthly billing. You can upgrade, downgrade, or cancel anytime with 30 days notice. No long-term commitments required."
  }
];

const FAQItem = ({ faq, isOpen, onClick }) => (
  <div className="border-b border-gray-200">
    <button
      onClick={onClick}
      className="flex justify-between items-center w-full py-6 px-6 text-left focus:outline-none hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-start">
        <HelpCircle className="w-5 h-5 text-primary mt-0.5 mr-4 flex-shrink-0" />
        <span className="font-medium text-gray-900 text-left">{faq.question}</span>
      </div>
      <ChevronDown 
        className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''}`} 
      />
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="pb-8 pl-14 pr-8">
            <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-tertiary/15 py-20 md:py-16" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-medium rounded-full bg-primary/10 text-primary mb-5">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our virtual office solutions. Can't find the answer you're looking for?
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-sm overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => toggleFAQ(index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
