import React from 'react';

const TermsConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header 
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Terms & Conditions
          </h1>
          <p className="text-gray-600 text-lg">
            Last Updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        */}

        <div className="space-y-6">
          {/* Welcome Section */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              Welcome to Saluni Fashion
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              These terms and conditions outline the rules and regulations for the use of
              Saluni Fashion Website, located at www.salunifashion.com.
            </p>
            <p className="text-gray-600 leading-relaxed">
              By accessing this website, we assume you accept these terms and conditions.
              Do not continue to use Saluni Fashion if you do not agree to all the terms
              and conditions stated on this page.
            </p>
          </section>

          {/* Intellectual Property */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              1. Intellectual Property Rights
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Other than the content you own, under these Terms, Saluni Fashion and/or
              its licensors own all the intellectual property rights and materials
              contained in this Website.
            </p>
            <p className="text-gray-600 leading-relaxed">
              You are granted limited license only for purposes of viewing the material
              contained on this Website.
            </p>
          </section>

          {/* Restrictions */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              2. Restrictions
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">You are specifically restricted from all of the following:</p>
            <ul className="space-y-2 text-gray-600">
              {[
                "Publishing any Website material in any other media",
                "Selling, sublicensing and/or otherwise commercializing any Website material",
                "Publicly performing and/or showing any Website material",
                "Using this Website in any way that is or may be damaging to this Website",
                "Using this Website contrary to applicable laws and regulations",
                "Engaging in any data mining, data harvesting, data extracting or any other similar activity"
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Your Content */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              3. Your Content
            </h2>
            <p className="text-gray-600 leading-relaxed">
              In these Terms and Conditions, Your Content shall mean any audio, video,
              text, images or other material you choose to display on this Website.
              By displaying Your Content, you grant Saluni Fashion a non-exclusive,
              worldwide irrevocable, sub-licensable license to use, reproduce, adapt,
              publish, translate and distribute it in any and all media.
            </p>
          </section>

          {/* Orders and Payment */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              4. Orders and Payment
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              All orders placed through the Website are subject to acceptance by Saluni Fashion.
              We reserve the right to refuse any order for any reason.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Payment must be made in full at the time of ordering. We accept various
              payment methods as displayed on our payment page.
            </p>
          </section>

          {/* Shipping and Delivery */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              5. Shipping and Delivery
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We aim to process and ship orders within 2-3 business days. Delivery times
              may vary depending on your location and shipping method selected.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Saluni Fashion is not responsible for any delays in delivery caused by
              third-party shipping companies or unforeseen circumstances.
            </p>
          </section>

          {/* Returns and Refunds */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              6. Returns and Refunds
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We accept returns within 30 days of delivery for items in original condition
              with tags attached. Sale items may have different return policies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Refunds will be processed to the original payment method within 7-10 business
              days after we receive the returned items.
            </p>
          </section>

          {/* Privacy */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              7. Privacy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Your privacy is important to us. Please read our Privacy Policy to understand
              how we collect, use, and protect your personal information.
            </p>
          </section>

          {/* No Warranties */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              8. No Warranties
            </h2>
            <p className="text-gray-600 leading-relaxed">
              This Website is provided as is with all faults, and Saluni Fashion
              expresses no representations or warranties of any kind related to this
              Website or the materials contained on this Website.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              9. Limitation of Liability
            </h2>
            <p className="text-gray-600 leading-relaxed">
              In no event shall Saluni Fashion, nor any of its officers, directors,
              and employees, be held liable for anything arising out of or in any way
              connected with your use of this Website.
            </p>
          </section>

          {/* Indemnification */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              10. Indemnification
            </h2>
            <p className="text-gray-600 leading-relaxed">
              You hereby indemnify to the fullest extent Saluni Fashion from and against
              any and/or all liabilities, costs, demands, causes of action, damages and
              expenses arising in any way related to your breach of any of the provisions
              of these Terms.
            </p>
          </section>

          {/* Severability */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              11. Severability
            </h2>
            <p className="text-gray-600 leading-relaxed">
              If any provision of these Terms is found to be invalid under any applicable
              law, such provisions shall be deleted without affecting the remaining
              provisions herein.
            </p>
          </section>

          {/* Variation of Terms */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              12. Variation of Terms
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Saluni Fashion is permitted to revise these Terms at any time as it sees fit,
              and by using this Website you are expected to review these Terms on a regular basis.
            </p>
          </section>

          {/* Contact Information */}
          <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-500">
              13. Contact Information
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              If you have any questions about these Terms and Conditions, please contact us:
            </p>
            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-purple-500 space-y-3">
              <p className="text-gray-700 font-medium">📧 Email: salunifashion123@gmail.com</p>
              <p className="text-gray-700 font-medium">📞 Phone: +94 77 409 5909</p>
              <p className="text-gray-700 font-medium">📍 Address: No: 1132,2A, Pannipitiya Rd, Thalawathugoda , Colombo, Sri Lanka</p>
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 pt-8 border-t border-gray-300">
          <p className="text-gray-500 text-sm">
            Thank you for choosing Saluni Fashion. We are committed to providing you with
            the best shopping experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;