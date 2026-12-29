"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import ThemeToggle from "./theme-toggle";
import SearchDialog from "./search-dialog";

export default function Navbar() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // ⌘K / Ctrl+K to toggle search dialog
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/academic", label: "Academic" },
    { href: "/projects", label: "Projects" },
    { href: "/blog", label: "Blog" },
    { href: "/til", label: "TIL" },
    { href: "/tags", label: "Tags" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#F2F2F0]/95 dark:bg-[#111218]/95 backdrop-blur border-b-[1.5px] border-[#0F0F12] dark:border-[#384057]">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-14">
            {/* Logo / Name — Consul mark in light, Justinian Slate mark in dark */}
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg font-medium text-[#0F0F12] dark:text-[#F2F2F0] hover:opacity-80 transition-opacity shrink-0"
            >
              <Image
                src="/favicon-consul.svg"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6 rounded-[2px] dark:hidden"
              />
              <Image
                src="/favicon-justinian.svg"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6 rounded-[2px] hidden dark:block"
              />
              <span className="hidden md:inline font-serif font-semibold tracking-tight">Reha Tuncer</span>
            </Link>

            {/* Desktop Nav Links (md+) */}
            <div className="hidden md:flex items-center space-x-0.5">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-2.5 py-1.5 text-sm font-medium rounded-[2px] transition-colors duration-200 nav-link ${
                      active
                        ? "text-[#C83F2D] dark:text-[#D64E38] nav-link-active"
                        : "text-[#434754] dark:text-[#A6AEBF] hover:text-[#0F0F12] dark:hover:text-[#F2F2F0]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Search trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-[2px] transition-colors hover:bg-[#E5E6EA] dark:hover:bg-[#212431] text-[#434754] dark:text-[#A6AEBF]"
                aria-label="Search (Command K)"
                title="Search (Command K)"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <ThemeToggle />
            </div>

            {/* Mobile controls (below md) */}
            <div className="flex md:hidden items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-[2px] transition-colors hover:bg-[#E5E6EA] dark:hover:bg-[#212431] text-[#434754] dark:text-[#A6AEBF]"
                aria-label="Search (⌘K)"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <ThemeToggle />
              {/* Hamburger button */}
              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 rounded-[2px] transition-colors hover:bg-[#E5E6EA] dark:hover:bg-[#212431] text-[#434754] dark:text-[#A6AEBF]"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu-panel"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <div
          id="mobile-menu-panel"
          role="navigation"
          aria-label="Mobile navigation"
          className={`md:hidden mobile-menu ${mobileMenuOpen ? "mobile-menu-open" : ""}`}
        >
          <div className="mobile-menu-inner">
            <div className="max-w-4xl mx-auto px-4 py-3 space-y-1 border-t-[1.5px] border-[#0F0F12] dark:border-[#384057] bg-[#F2F2F0]/98 dark:bg-[#111218]/98 backdrop-blur">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 text-sm font-medium rounded-[2px] transition-colors duration-150 ${
                      active
                        ? "bg-[#E5E6EA] dark:bg-[#212431] text-[#C83F2D] dark:text-[#D64E38]"
                        : "text-[#0F0F12] dark:text-[#F2F2F0] hover:bg-[#E5E6EA] dark:hover:bg-[#171922]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 top-14 z-40 bg-black/25 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
