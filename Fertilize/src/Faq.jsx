import React, { useState } from "react";
import About from "./About";

function Faq() {
  // FAQ questions and answers
  const faqs = [
    {
      question: "What is the Fertilizer Recommendation System?",
      answer:
        "The Fertilizer Recommendation System is an interactive tool designed to provide tailored fertilizer recommendations based on specific inputs such as soil color, crop type, age of the crop, and fertilizer usage history. It aims to optimize crop growth and enhance agricultural productivity.",
    },
    {
      question: "How do I use the Fertilizer Recommendation System?",
      answer:
        "To use the system, select your soil color, crop type, crop age, and indicate if you've used any fertilizer in the past 10 days. The system will provide a tailored fertilizer recommendation to optimize crop growth.",
    },
    {
      question: "What types of crops does the system support?",
      answer:
        "The system supports a variety of crops including Maize, Sugarcane, Cotton, Tobacco, Paddy, Barley, Wheat, Millets, Oil seeds, Pulses, and Ground Nuts.",
    },
    {
      question: "How is the fertilizer recommendation calculated?",
      answer:
        "The system uses machine learning models trained on agricultural data to predict the most suitable fertilizer based on inputs like soil color, crop type, crop age, and fertilizer usage history.",
    },
    {
      question: "Can I get recommendations for crops not listed?",
      answer:
        "Currently, the system supports a fixed set of crops, but we are working to include more crop types in the future.",
    },
    {
      question: "How often should I update the soil data?",
      answer:
        "It is recommended to update the soil data periodically or whenever significant changes in soil conditions are observed.",
    },
    {
      question: "What should I do if I encounter an error with the system?",
      answer:
        "If you encounter an error, please check your inputs for accuracy. If the issue persists, feel free to contact support for further assistance.",
    },
    {
      question: "What is the NPK ratio?",
      answer:
        "The NPK ratio represents the percentages of Nitrogen (N), Phosphorus (P), and Potassium (K) in a fertilizer. This ratio is essential for understanding the fertilizer's suitability for different crops.",
    },
    {
      question: "How do I interpret the fertilizer recommendation?",
      answer:
        "The system provides a tailored fertilizer recommendation based on the selected inputs. The recommendation will include the type of fertilizer and the quantity to apply.",
    },
    {
      question: "Can I use this system for organic farming?",
      answer:
        "The system is designed to recommend fertilizers based on standard agricultural practices. For organic farming, it's important to use organic fertilizers or consult with experts in organic agriculture.",
    },
    {
      question: "Is this system available on mobile?",
      answer:
        "Yes, the system is responsive and works well on both desktop and mobile devices.",
    },
    {
      question: "What factors affect crop growth?",
      answer:
        "Factors such as soil quality, weather conditions, water availability, and fertilizer use all play a crucial role in crop growth.",
    },
    {
      question: "Does the system provide weather-based recommendations?",
      answer:
        "Yes, the system uses weather data to provide more accurate fertilizer recommendations tailored to current environmental conditions.",
    },
    {
      question: "How do I get started with the system?",
      answer:
        "Simply visit the website, select your soil and crop type, and input the necessary data such as crop age and fertilizer usage to get started.",
    },
    {
      question: "How often should I fertilize my crops?",
      answer:
        "The frequency of fertilization depends on the crop type, soil health, and environmental conditions. The system will suggest the optimal fertilization schedule.",
    },
    {
      question: "Are there any guidelines for irrigating crops?",
      answer:
        "Yes, the system provides irrigation guidelines based on soil moisture and crop requirements.",
    },
    {
      question: "Can I track the performance of my crops?",
      answer:
        "While the system does not directly track crop performance, it can help you make informed decisions to improve crop health and productivity.",
    },
    {
      question: "Is the Fertilizer Recommendation System free to use?",
      answer:
        "Yes, the Fertilizer Recommendation System is free to use for all users.",
    },
    {
      question: "How do I provide feedback on the system?",
      answer:
        "We welcome feedback! You can provide feedback through the contact form on our website or by reaching out to our support team.",
    },
    {
      question: "Who developed the Fertilizer Recommendation System?",
      answer:
        "The system was developed by AgroFertile, a team of agricultural and AI experts aiming to improve farming practices through technology.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Toggle FAQ answer visibility
  const toggleAnswer = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null); // Hide the answer if clicked again
    } else {
      setActiveIndex(index); // Show the answer
    }
  };

  // Handle custom query submission
  const handleQuerySubmit = (e) => {
    e.preventDefault();
    alert(`Your query: "${query}" has been submitted! Our team will respond within 24 hours.`);
    setQuery(""); // Reset the query field
  };

  // Filter FAQs based on search term
  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-amber-50 pt-24 pb-16">
      {/* Header Section */}
      <div className="container mx-auto px-4 mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-green-700 max-w-2xl mx-auto">
          Find answers to common questions about our fertilizer recommendation system and how to get the most out of it for your crops.
        </p>
        
        {/* Search Bar */}
        <div className="max-w-xl mx-auto mt-8 relative">
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-4 rounded-2xl border border-green-200 focus:ring-2 focus:ring-green-500 focus:border-transparent shadow-sm"
          />
          <i className="fas fa-search absolute right-5 top-1/2 transform -translate-y-1/2 text-green-400"></i>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* FAQ Items */}
          <div className="space-y-4 mb-16">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-2xl shadow-md overflow-hidden border border-green-100 transition-all duration-300 hover:shadow-lg"
                >
                  <button
                    onClick={() => toggleAnswer(index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  >
                    <h3 className="text-lg font-semibold text-green-900 pr-4">{faq.question}</h3>
                    <span className="flex-shrink-0">
                      {activeIndex === index ? (
                        <i className="fas fa-chevron-up text-green-600"></i>
                      ) : (
                        <i className="fas fa-chevron-down text-green-600"></i>
                      )}
                    </span>
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-6 pb-5 pt-2">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <i className="fas fa-search text-5xl text-green-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-green-800 mb-2">No results found</h3>
                <p className="text-green-600">Try different search terms or browse all questions</p>
              </div>
            )}
          </div>

          {/* Custom Query Section */}
          <div className="bg-gradient-to-r from-green-50 to-amber-50 rounded-3xl p-8 shadow-inner border border-green-200">
            <div className="text-center mb-6">
              <i className="fas fa-question-circle text-4xl text-green-500 mb-3"></i>
              <h2 className="text-2xl font-bold text-green-900">Still have questions?</h2>
              <p className="text-green-700">We're here to help! Ask us anything not covered above.</p>
            </div>
            
            <form onSubmit={handleQuerySubmit} className="space-y-4">
              <div>
                <label htmlFor="customQuery" className="block text-sm font-medium text-green-800 mb-2">
                  Your Question
                </label>
                <textarea
                  id="customQuery"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type your question here..."
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border border-green-200 focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3.5 px-6 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Submit Question
              </button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-green-200/50 text-center">
              <p className="text-green-700 mb-2">Prefer to contact us directly?</p>
              <p className="text-green-600">
                Email us at <span className="font-semibold">support@agrofertile.com</span> or call <span className="font-semibold">+1 (555) 123-4567</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20">
        <About />
      </div>
    </div>
  );
}

export default Faq;