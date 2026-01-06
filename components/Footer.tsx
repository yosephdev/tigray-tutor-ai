"use client";
import React from "react";
import Link from "next/link";
import { useState } from "react";
import {
  Mail,
  Github,
  Twitter,
  ArrowUp,
  Globe,
  GraduationCap,
  Facebook,
  Linkedin,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useAuth } from "@/components/auth/AuthProvider";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { user } = useAuth();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16 grid md:grid-cols-12 gap-8">
        {/* 1. Brand + Newsletter */}
        <div className="md:col-span-4">
          <Link href="/" className="flex items-center space-x-2 mb-4 hover:opacity-80 transition">
            <GraduationCap className="h-7 w-7 text-indigo-400" />
            <span className="text-xl font-bold text-white">{siteConfig.name}</span>
          </Link>
          <p className="text-sm mb-2">
            AI-powered learning for Tigrinya students. Built with ❤️ for the
            Tigray educational community.
          </p>
          <p className="text-xs text-gray-500 mb-6">
            A {siteConfig.organization} project
          </p>

          {/* Newsletter */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // TODO: Implement newsletter signup
              alert(`Subscribed with ${email}`);
              setEmail("");
            }}
            className="flex gap-2"
          >
            <input
              type="email"
              placeholder="Your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition font-medium"
            >
              Subscribe
            </button>
          </form>

          {/* Social icons */}
          <div className="flex space-x-4 mt-6">
            <a 
              href={siteConfig.social.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a 
              href={siteConfig.social.twitter} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a 
              href="https://facebook.com/ternafit" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a 
              href="https://linkedin.com/company/ternafit" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* 2. Learn */}
        <div className="md:col-span-2">
          <div className="font-semibold text-white mb-4">Learn</div>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/dashboard" className="hover:text-white transition">Dashboard</Link>
            </li>
            <li>
              <Link href="/lessons" className="hover:text-white transition">Lessons</Link>
            </li>
            <li>
              <Link href="/exercises" className="hover:text-white transition">Exercises</Link>
            </li>
            <li>
              <Link href="/chat" className="hover:text-white transition">AI Tutor</Link>
            </li>
            <li>
              <Link href="/progress" className="hover:text-white transition">Progress</Link>
            </li>
          </ul>
        </div>

        {/* 3. Account */}
        <div className="md:col-span-2">
          <div className="font-semibold text-white mb-4">Account</div>
          <ul className="space-y-3 text-sm">
            {user ? (
              <>
                <li>
                  <Link href="/dashboard" className="hover:text-white transition">My Dashboard</Link>
                </li>
                <li>
                  <Link href="/profile" className="hover:text-white transition">Profile</Link>
                </li>
                <li>
                  <Link href="/settings" className="hover:text-white transition">Settings</Link>
                </li>
                <li>
                  <Link href="/saved" className="hover:text-white transition">Saved Items</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/auth/signin" className="hover:text-white transition">Sign In</Link>
                </li>
                <li>
                  <Link href="/auth/signup" className="hover:text-white transition">Sign Up</Link>
                </li>
                <li>
                  <Link href="/demo" className="hover:text-white transition">Try Demo</Link>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* 4. Resources */}
        <div className="md:col-span-2">
          <div className="font-semibold text-white mb-4">Resources</div>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/demo" className="hover:text-white transition">Demo</Link>
            </li>
            <li>
              <a 
                href={siteConfig.social.github}
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.supportEmail}`} className="hover:text-white transition">
                Support
              </a>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition">Terms of Service</Link>
            </li>
          </ul>
        </div>

        {/* 5. Contact */}
        <div className="md:col-span-2">
          <div className="font-semibold text-white mb-4">Contact</div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-indigo-400" />
              <a href={`mailto:${siteConfig.supportEmail}`} className="hover:text-white transition">
                {siteConfig.supportEmail}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-indigo-400" />
              <a href={siteConfig.url} className="hover:text-white transition">
                tutor.ternafit.org
              </a>
            </li>
          </ul>
          
          {/* Language switcher */}
          <div className="mt-6">
            <label className="flex items-center gap-2 text-xs text-gray-400">
              <Globe className="h-4 w-4" />
              <select className="bg-gray-800 border border-gray-700 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="en">English</option>
                <option value="ti">ትግርኛ (Tigrinya)</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} by{" "}
            <a 
              href="https://ternafit.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              {siteConfig.organization}
            </a>
            . All rights reserved.
          </p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms</Link>
            <span className="text-indigo-400 font-medium">{siteConfig.taglineTigrinya}</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
