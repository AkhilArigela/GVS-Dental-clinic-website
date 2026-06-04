"use client";

import React, { useState } from "react";

const faqs = [
  {
    question: "How often should I visit the dentist?",
    answer: "Generally, we recommend visiting the dentist twice a year for a routine checkup and professional cleaning. However, if you have specific dental issues, we may suggest more frequent visits."
  },
  {
    question: "How often should I brush my teeth?",
    answer: "You should brush your teeth at least twice a day—once in the morning and once right before bed. Use a soft-bristled brush and fluoride toothpaste, and brush for a full two minutes."
  },
  {
    question: "How often should I floss?",
    answer: "It is highly recommended to floss at least once a day. Flossing removes food particles and sticky plaque from between your teeth and under the gumline, areas where your toothbrush cannot reach."
  },
  {
    question: "What happens during a routine dental checkup?",
    answer: "During a routine checkup, Dr. G. V. Seshu will examine your teeth, gums, and mouth for signs of decay or disease. We will also perform a professional cleaning to remove plaque and tartar, and may take X-rays if necessary."
  },
  {
    question: "Why are regular dental cleanings important?",
    answer: "Even with excellent daily brushing and flossing, plaque can harden into tartar over time. Professional cleanings are the only way to remove tartar, which helps prevent cavities, bad breath, and gum disease."
  },
  {
    question: "What causes tooth decay?",
    answer: "Tooth decay (cavities) is caused by a sticky film of bacteria called plaque. When you eat sugary or starchy foods, the bacteria produce acids that eat away at your tooth enamel over time."
  },
  {
    question: "What is plaque and why is it harmful?",
    answer: "Plaque is a clear, sticky film of bacteria that constantly forms on your teeth. It is harmful because the bacteria in plaque produce acids that can destroy tooth enamel, leading to cavities and gum disease (gingivitis)."
  },
  {
    question: "What is tartar and how is it removed?",
    answer: "Tartar is plaque that has hardened on your teeth. Once tartar forms, it bonds firmly to the enamel and can cause severe gum inflammation. It cannot be brushed away at home and must be removed by a dental professional using special tools."
  },
  {
    question: "How can I improve my oral hygiene?",
    answer: "To improve oral hygiene, brush twice daily, floss once a day, use an antiseptic mouthwash, reduce your intake of sugary foods and drinks, and maintain your 6-month checkups with our clinic."
  },
  {
    question: "What foods are best for healthy teeth?",
    answer: "Foods rich in calcium like cheese, milk, and plain yogurt help rebuild enamel. Crunchy, water-rich fruits and vegetables like apples, carrots, and celery stimulate saliva flow, which naturally washes away bacteria."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Got Questions?</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600">Find quick answers to common questions about our clinic and treatments.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white border ${openIndex === index ? 'border-primary shadow-md' : 'border-gray-200 shadow-sm'} rounded-2xl overflow-hidden transition-all duration-300`}
            >
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-primary' : 'text-gray-900'}`}>
                  {faq.question}
                </span>
                <span className={`flex-shrink-0 ml-4 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-primary' : 'text-gray-400'}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </span>
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
