"use client";

import React from "react";
import Link from "@/components/LocaleLink";
import { GraduationCap, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            <strong>Last Updated:</strong> January 6, 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Introduction
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Welcome to {siteConfig.name} ("{siteConfig.shortName}", "we", "our", or "us"). 
              We are committed to protecting your privacy and ensuring the security of your personal information. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you 
              use our AI-powered educational platform.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              {siteConfig.name} is operated by {siteConfig.organization} and is designed to provide 
              educational services to Tigrinya-speaking students in alignment with the Tigray regional curriculum.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Information We Collect
            </h2>
            <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-3">
              2.1 Information You Provide
            </h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-4 space-y-2">
              <li>Account information (name, email address, password)</li>
              <li>Profile information (grade level, preferred language)</li>
              <li>Educational content you create or interact with</li>
              <li>Messages and queries submitted to our AI tutor</li>
              <li>Feedback and support communications</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-3">
              2.2 Information Collected Automatically
            </h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-4 space-y-2">
              <li>Device information (browser type, operating system)</li>
              <li>Usage data (pages visited, features used, learning progress)</li>
              <li>Log data (IP address, access times)</li>
              <li>Offline usage data synchronized when online</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We use collected information for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>Providing personalized AI tutoring and educational content</li>
              <li>Tracking and displaying your learning progress</li>
              <li>Improving our platform and AI responses</li>
              <li>Communicating with you about your account and updates</li>
              <li>Ensuring platform security and preventing abuse</li>
              <li>Complying with legal obligations</li>
              <li>Supporting teachers in monitoring student progress (for school accounts)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Data Sharing and Disclosure
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We do not sell your personal information. We may share information in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li><strong>With Teachers/Schools:</strong> If you're a student using a school account, 
                teachers and administrators may view your progress and interactions</li>
              <li><strong>Service Providers:</strong> We use third-party services (Firebase, Google Cloud) 
                to host and operate our platform</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>With Consent:</strong> When you explicitly authorize sharing</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Data Security
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              We implement industry-standard security measures to protect your data:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li>Encryption of data in transit and at rest</li>
              <li>Secure authentication through Firebase Auth</li>
              <li>Regular security audits and updates</li>
              <li>Access controls limiting data access to authorized personnel</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Children's Privacy
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Our platform is designed for educational use by students of all ages. For users under 13, 
              we require parental or guardian consent. Schools and teachers using our platform for 
              students are responsible for obtaining appropriate consent. We collect only information 
              necessary for educational purposes and do not knowingly collect personal information 
              from children without appropriate consent.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Your Rights
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              You have the following rights regarding your personal data:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-2">
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Correction:</strong> Update inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and data</li>
              <li><strong>Export:</strong> Download your data in a portable format</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. Offline Data Storage
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Our platform supports offline learning. When offline, your learning data is stored locally 
              on your device and synchronized with our servers when you reconnect. This local data is 
              subject to your device's security settings.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Changes to This Policy
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              We may update this Privacy Policy from time to time. We will notify you of significant 
              changes by posting the new policy on this page and updating the "Last Updated" date. 
              Your continued use of the platform after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              10. Contact Us
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              If you have questions about this Privacy Policy or our data practices, please contact us:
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
        </div>
      </main>

      <Footer />
    </div>
  );
}
