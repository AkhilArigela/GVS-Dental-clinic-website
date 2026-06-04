"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Area */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:scale-105 transition-transform duration-300">
                GVS
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-primary leading-none tracking-tight">
                  Dental Clinic
                </span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
                  Premium Care
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-gray-600">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#about" className="hover:text-primary transition-colors">About Us</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#education" className="hover:text-primary transition-colors">Education</a>
            <a href="#location" className="hover:text-primary transition-colors">Location</a>
          </nav>

          {/* Desktop Contact & CTA */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <div className="flex flex-col text-right">
              <span className="text-sm font-semibold text-gray-800">
                Mon-Sat: 10AM - 9PM
              </span>
              <span className="text-xs text-gray-500">Sunday Closed</span>
            </div>

            <a
              href="tel:+919912588999"
              className="group flex items-center gap-2 text-gray-700 hover:text-primary transition-colors duration-300"
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-4 h-4 text-primary"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                  />
                </svg>
              </div>
              <span className="font-medium">+91 99125 88999</span>
            </a>

            <a href="#book" className="btn-accent text-sm">
              Schedule Visit
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-primary p-2 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-4 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg">
          <nav className="flex flex-col space-y-4 pt-2 pb-4 border-b border-gray-100 text-gray-700 font-medium">
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">Home</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">About Us</a>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">Services</a>
            <a href="#education" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">Education</a>
            <a href="#location" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">Location</a>
          </nav>

          <div className="flex flex-col space-y-2 pt-2">
            <span className="text-sm font-semibold text-gray-800">
              Hours: Mon-Sat 10AM - 9PM
            </span>
            <a
              href="tel:+919912588999"
              className="text-primary font-medium flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>
              +91 99125 88999
            </a>
          </div>
          <a
            href="#book"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block w-full text-center btn-accent mt-4"
          >
            Schedule Visit
          </a>
        </div>
      </div>
    </header>
  );
}
