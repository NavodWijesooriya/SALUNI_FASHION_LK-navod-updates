'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState<string>('introduction');

  const sections = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'data-collection', title: 'Data We Collect' },
    { id: 'data-usage', title: 'How We Use Your Data' },
    { id: 'data-sharing', title: 'Data Sharing' },
    { id: 'cookies', title: 'Cookies & Tracking' },
    { id: 'security', title: 'Data Security' },
    { id: 'rights', title: 'Your Rights' },
  ];

  const lastUpdated = "December 1, 2024";

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <>
      <Head>
        <title>Privacy Policy | Saluni Fashion</title>
        <meta name="description" content="Learn how Saluni Fashion protects your privacy and handles your personal data." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          {/* <div className="text-center mb-8 lg:mb-12">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-base lg:text-lg text-gray-600 max-w-3xl mx-auto">
              Your privacy is important to us. This policy explains how Saluni Fashion
              collects, uses, and protects your personal information.
            </p>
            <div className="mt-4 text-sm text-gray-500">
              Last updated: {lastUpdated}
            </div>
          </div> */}

          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6 sticky top-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Table of Contents</h3>
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${activeSection === section.id
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                    >
                      {section.title}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4">
              <div className="bg-white rounded-lg shadow-sm p-6 lg:p-8">
                {/* Introduction */}
                <section id="introduction" className="mb-8 lg:mb-12 scroll-mt-4">
                  <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
                  <p className="text-gray-700 mb-4">
                    Welcome to Saluni Fashion We are committed to
                    protecting your privacy and ensuring the security of your personal information.
                    This Privacy Policy explains how we collect, use, disclose, and safeguard
                    your information when you visit our website salunifashion.lk.
                  </p>
                  <p className="text-gray-700">
                    By using our website, you consent to the data practices described in this policy.
                    If you do not agree with the terms of this policy, please do not access the site.
                  </p>
                </section>

                {/* Data Collection */}
                <section id="data-collection" className="mb-8 lg:mb-12 scroll-mt-4">
                  <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>

                  <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-3">Personal Information</h3>
                  <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                    <li>Name and contact details (email, phone number, address)</li>
                    <li>Payment information (processed securely through our payment partners)</li>
                    <li>Account credentials</li>
                    <li>Order history and preferences</li>
                    <li>Communication preferences</li>
                  </ul>

                  <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-3">Automatically Collected Information</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>IP address and browser type</li>
                    <li>Device information</li>
                    <li>Usage data and browsing patterns</li>
                    <li>Cookies and similar technologies</li>
                  </ul>
                </section>

                {/* Data Usage */}
                <section id="data-usage" className="mb-8 lg:mb-12 scroll-mt-4">
                  <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
                  <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Order Processing</h4>
                      <p className="text-blue-800 text-sm">
                        Process your orders, deliver products, and provide customer support
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Personalization</h4>
                      <p className="text-green-800 text-sm">
                        Personalize your shopping experience and recommend products
                      </p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-900 mb-2">Communication</h4>
                      <p className="text-purple-800 text-sm">
                        Send order updates, promotions, and fashion trends (with your consent)
                      </p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-orange-900 mb-2">Improvement</h4>
                      <p className="text-orange-800 text-sm">
                        Improve our website, products, and services
                      </p>
                    </div>
                  </div>
                </section>

                {/* Data Sharing */}
                <section id="data-sharing" className="mb-8 lg:mb-12 scroll-mt-4">
                  <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Data Sharing and Disclosure</h2>
                  <p className="text-gray-700 mb-4">
                    We do not sell your personal information to third parties. We may share your
                    information with:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Service providers (payment processors, shipping companies)</li>
                    <li>Legal authorities when required by law</li>
                    <li>Business partners with your explicit consent</li>
                    <li>Affiliated companies for operational purposes</li>
                  </ul>
                </section>

                {/* Cookies */}
                <section id="cookies" className="mb-8 lg:mb-12 scroll-mt-4">
                  <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking Technologies</h2>
                  <p className="text-gray-700 mb-4">
                    We use cookies and similar technologies to enhance your browsing experience,
                    analyze site traffic, and personalize content.
                  </p>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Types of Cookies We Use:</h4>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                      <li><strong>Essential Cookies:</strong> Required for basic site functionality</li>
                      <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our site</li>
                      <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                      <li><strong>Marketing Cookies:</strong> Deliver relevant advertisements</li>
                    </ul>
                  </div>

                  <p className="text-gray-700 mt-4 text-sm">
                    You can control cookie preferences through your browser settings.
                    However, disabling cookies may affect site functionality.
                  </p>
                </section>

                {/* Security */}
                <section id="security" className="mb-8 lg:mb-12 scroll-mt-4">
                  <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
                  <p className="text-gray-700 mb-4">
                    We implement appropriate technical and organizational security measures
                    to protect your personal information against unauthorized access,
                    alteration, disclosure, or destruction.
                  </p>
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                    <p className="text-yellow-700 text-sm">
                      <strong>Note:</strong> While we strive to protect your information,
                      no method of transmission over the Internet is 100% secure. We cannot
                      guarantee absolute security but we continuously work to maintain the
                      highest standards of data protection.
                    </p>
                  </div>
                </section>

                {/* Your Rights */}
                <section id="rights" className="mb-8 lg:mb-12 scroll-mt-4">
                  <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Your Privacy Rights</h2>
                  <p className="text-gray-700 mb-4">
                    Depending on your location, you may have the following rights regarding
                    your personal information:
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Right to Access</h4>
                        <p className="text-gray-700 text-sm">Request a copy of your personal data</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Right to Correction</h4>
                        <p className="text-gray-700 text-sm">Update or correct inaccurate information</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Right to Deletion</h4>
                        <p className="text-gray-700 text-sm">Request deletion of your personal data</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Right to Object</h4>
                        <p className="text-gray-700 text-sm">Object to certain data processing activities</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Contact Section */}
                {/* <section className="mt-8 lg:mt-12 pt-6 lg:pt-8 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Us</h3>
                  <p className="text-gray-700 text-sm">
                    If you have any questions about this Privacy Policy or your personal data,
                    please contact us at <a href="mailto:salunifashion123@gmail.com" className="text-blue-600 hover:underline">Saluni Fashion</a>
                  </p>
                </section> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;