'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is your return policy?",
    answer:
      "You can return unworn items within 14 days of delivery for a full refund. Please ensure the items are in their original condition with tags attached.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes! We ship worldwide. Shipping costs and delivery times vary by destination and will be calculated at checkout.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, you’ll receive a tracking link via email. You can also log into your account to view your order status.",
  },
  {
    question: "Do you restock sold-out items?",
    answer:
      "We frequently restock popular items. You can subscribe to restock notifications on the product page to get notified when it’s back.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit/debit cards, PayPal, and mobile wallets like Apple Pay and Google Pay.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-gradient-to-br from-white via-[#f7f7fa] to-[#e9e9f3] min-h-screen py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* <h1 className="text-4xl font-bold text-center mb-12 text-gray-800 tracking-tight">
          Frequently Asked Questions
        </h1> */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white/90 border border-gray-200 shadow-lg transition-shadow hover:shadow-xl"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-8 py-5 text-left font-semibold text-lg text-gray-800 focus:outline-none"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-gray-500 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6 text-gray-600 text-base leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
