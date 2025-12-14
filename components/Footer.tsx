"use client";
import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Youtube,
  ArrowUp,
  Globe,
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("All systems operational"); // fetch from /api/status if you want

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16 grid md:grid-cols-12 gap-8">
        {/* 1. Brand + Newsletter */}
        <div className="md:col-span-4">
          <div className="flex items-center space-x-2 mb-4">
            <BookOpen className="h-6 w-6 text-indigo-400" />
            <span className="text-xl font-bold text-white">Tigray Tutor</span>
          </div>
          <p className="text-sm mb-6">
            AI-powered learning for Tigrinya students. Built with ❤️ for the
            Tigray educational community.
          </p>

          {/* Newsletter */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // POST /api/newsletter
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
              className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Subscribe
            </button>
          </form>

          {/* Social icons */}
          <div className="flex space-x-4 mt-6">
            <Github className="h-5 w-5 hover:text-white cursor-pointer" />
            <Twitter className="h-5 w-5 hover:text-white cursor-pointer" />
            <Linkedin className="h-5 w-5 hover:text-white cursor-pointer" />
            <Youtube className="h-5 w-5 hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* 2. Product */}
        <div className="md:col-span-2">
          <div className="font-semibold text-white mb-3">Product</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/features">Features</Link>
            </li>
            <li>
              <Link href="/pricing">Pricing</Link>
            </li>
            <li>
              <Link href="/curriculum">Curriculum</Link>
            </li>
            <li>
              <Link href="/offline">Offline mode</Link>
            </li>
            <li>
              <Link href="/integrations">Integrations</Link>
            </li>
            <li>
              <Link href="/changelog">Changelog</Link>
            </li>
          </ul>
        </div>

        {/* 3. Resources */}
        <div className="md:col-span-2">
          <div className="font-semibold text-white mb-3">Resources</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/guides">Guides</Link>
            </li>
            <li>
              <Link href="/case-studies">Case studies</Link>
            </li>
            <li>
              <Link href="/webinars">Webinars</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/download">Download center</Link>
            </li>
          </ul>
        </div>

        {/* 4. Company */}
        <div className="md:col-span-2">
          <div className="font-semibold text-white mb-3">Company</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about">About us</Link>
            </li>
            <li>
              <Link href="/careers">
                Careers{" "}
                <span className="text-indigo-400 text-xs">We’re hiring</span>
              </Link>
            </li>
            <li>
              <Link href="/press">Press kit</Link>
            </li>
            <li>
              <Link href="/partners">Partners</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* 5. Legal + Status + Language */}
        <div className="md:col-span-2">
          <div className="font-semibold text-white mb-3">Legal</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms of Service</Link>
            </li>
            <li>
              <Link href="/cookies">Cookie Policy</Link>
            </li>
            <li>
              <Link href="/compliance">Compliance</Link>
            </li>
          </ul>

          {/* System status badge */}
          <div className="mt-6">
            <div className="flex items-center gap-2 text-xs">
              <span
                className={`h-2 w-2 rounded-full ${
                  status.includes("operational") ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <span>{status}</span>
            </div>
          </div>

          {/* Language switcher */}
          <div className="mt-4">
            <label className="flex items-center gap-2 text-xs">
              <Globe className="h-4 w-4" />
              <select className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>English</option>
                <option>Tigrinya</option>
                <option>Amharic</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
        <p>
          &copy; {new Date().getFullYear()} Tigray Tutor. All rights reserved.
        </p>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <span>Certified:</span>
          <img src="/badges/gdpr.svg" alt="GDPR" className="h-6" />
          <img src="/badges/iso27001.svg" alt="ISO 27001" className="h-6" />
          <button
            onClick={scrollToTop}
            className="ml-4 p-2 rounded bg-gray-800 hover:bg-gray-700 transition"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
