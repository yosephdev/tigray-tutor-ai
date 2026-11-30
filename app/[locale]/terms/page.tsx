"use client";

import React from "react";
import Link from "@/components/LocaleLink";
import { GraduationCap, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header Navigation */}
      <header className="sticky top-0 z-20 bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex justify-between items-center">
            <Link
              href="/"
              className="flex items-center space-x-2"
              aria-label="Home"
            >
              <GraduationCap className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                {siteConfig.name}
              </span>
            </Link>
            <div className="flex items-center space-x-3">
              <ThemeToggle />
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Terms of Service
        </h1>
        
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            <strong>Last Updated:</strong> January 6, 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              By accessing or using {siteConfig.name} (the "Service"), you agree to be bound by these 
              Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Service.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              The Service is operated by {siteConfig.organization}. These Terms constitute a legally 
              binding agreement between you and {siteConfig.organization}.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Description of Service
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {siteConfig.name} is an AI-powered educational platform designed to provide:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>Personalized tutoring in Tigrinya and English</li>
              <li>Curriculum-aligned lessons for Tigray education standards</li>
              <li>Interactive exercises and assessments</li>
              <li>AI-powered chat assistance for learning</li>
              <li>Progress tracking and analytics</li>
              <li>Offline learning capabilities</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. User Accounts
            </h2>
            <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-3">
              3.1 Account Creation
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              To use certain features of the Service, you must create an account. You agree to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-4 space-y-2">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and update your information as needed</li>
              <li>Keep your password secure and confidential</li>
              <li>Notify us immediately of any unauthorized access</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-3">
              3.2 Account Types
            </h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li><strong>Student Accounts:</strong> For individual learners</li>
              <li><strong>Teacher Accounts:</strong> For educators to manage content and monitor students</li>
              <li><strong>School/Admin Accounts:</strong> For institutional administration</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Acceptable Use
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              You agree to use the Service only for lawful educational purposes. You must NOT:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>Use the Service for any illegal purpose</li>
              <li>Attempt to gain unauthorized access to any part of the Service</li>
              <li>Interfere with or disrupt the Service or servers</li>
              <li>Upload malicious code or content</li>
              <li>Harass, abuse, or harm other users</li>
              <li>Impersonate any person or entity</li>
              <li>Use the AI features to generate harmful, misleading, or inappropriate content</li>
              <li>Share account credentials with others</li>
              <li>Use automated systems to access the Service without permission</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. AI-Generated Content
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Our Service uses artificial intelligence to provide educational assistance. You acknowledge that:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>AI responses are generated automatically and may not always be accurate</li>
              <li>AI content should be used as a learning aid, not a definitive source</li>
              <li>Teachers and parents should supervise younger students' interactions</li>
              <li>We continuously work to improve AI accuracy and safety</li>
              <li>You can flag inappropriate or incorrect AI responses for review</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Intellectual Property
            </h2>
            <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-3">
              6.1 Our Content
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              The Service, including its design, features, and content (excluding user-generated content), 
              is owned by {siteConfig.organization} and protected by intellectual property laws. You may not 
              copy, modify, or distribute our content without permission.
            </p>

            <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-3">
              6.2 Your Content
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              You retain ownership of content you create. By uploading content, you grant us a license 
              to use, store, and display it in connection with the Service. Teachers uploading educational 
              materials confirm they have the right to share such content.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Privacy
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Your use of the Service is also governed by our{" "}
              <Link href="/privacy" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                Privacy Policy
              </Link>
              , which describes how we collect, use, and protect your information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Service Availability
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We strive to provide reliable service but do not guarantee:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>Uninterrupted access to the Service</li>
              <li>Error-free operation</li>
              <li>Compatibility with all devices or networks</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-300 mt-4">
              Our offline mode allows continued learning during connectivity issues, but some features 
              require an internet connection.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Termination
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We may suspend or terminate your account if you violate these Terms. You may delete your 
              account at any time through your settings. Upon termination:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>Your access to the Service will be revoked</li>
              <li>Your data may be deleted in accordance with our Privacy Policy</li>
              <li>You may request a copy of your data before deletion</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              10. Disclaimers
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DISCLAIM ALL WARRANTIES, 
              EXPRESS OR IMPLIED, INCLUDING:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>Merchantability and fitness for a particular purpose</li>
              <li>Accuracy or completeness of educational content</li>
              <li>That the Service will meet your specific requirements</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              11. Limitation of Liability
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, {siteConfig.organization.toUpperCase()} SHALL NOT 
              BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING 
              FROM YOUR USE OF THE SERVICE.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              12. Changes to Terms
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              We may modify these Terms at any time. We will notify users of significant changes via email 
              or through the Service. Continued use after changes constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              13. Governing Law
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              These Terms shall be governed by and construed in accordance with applicable laws, 
              without regard to conflict of law principles.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              14. Contact Information
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              For questions about these Terms, please contact us:
            </p>
            <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300">
                <strong>{siteConfig.name}</strong><br />
                {siteConfig.organization}<br />
                Email: <a href={`mailto:${siteConfig.supportEmail}`} className="text-emerald-600 dark:text-emerald-400 hover:underline">{siteConfig.supportEmail}</a><br />
                Website: <a href={siteConfig.url} className="text-emerald-600 dark:text-emerald-400 hover:underline">{siteConfig.url}</a>
              </p>
            </div>
          </section>

          <section className="mt-12 p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
            <p className="text-gray-700 dark:text-gray-300 text-center">
              By using {siteConfig.name}, you acknowledge that you have read, understood, and agree 
              to be bound by these Terms of Service.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
