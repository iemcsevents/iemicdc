"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type MenuItem = {
  id: number;
  title: string;
  path?: string;
  newTab: boolean;
  submenu?: MenuItem[];
};

const menuData: MenuItem[] = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "About",
    path: "/about",
    newTab: false,
  },
  {
    id: 3,
    title: "Call For Papers",
    path: "/papers",
    newTab: false,
  },
  {
    id: 4,
    title: "Speakers",
    path: "/speakers",
    newTab: false,
  },
  {
    id: 5,
    title: "Committee",
    path: "/committee",
    newTab: false,
  },
  {
    id: 6,
    title: "Registration",
    path: "/registrations",
    newTab: false,
  },
  {
    id: 7,
    title: "Venue",
    path: "/venue",
    newTab: false,
  },
  {
    id: 9,
    title: "Schedule",
    path: "/schedule",
    newTab: false,
  },
  {
    id: 8,
    title: "Previous Editions",
    newTab: false,
    submenu: [
      {
        id: 91,
        title: "IEM-ICDC 2026",
        path: "https://2026.iemicdc.org",
        newTab: true,
      },
      {
        id: 92,
        title: "IEM-ICDC 2025",
        path: "https://2025.iemicdc.org",
        newTab: true,
      },
    ],
  }
];

const Header = () => {
  const menuRef = useRef<HTMLUListElement>(null);
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const pathname = usePathname();

  const handleStickyNavbar = () => {
    setSticky(window.scrollY >= 20);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar);
    return () => window.removeEventListener("scroll", handleStickyNavbar);
  }, []);

  const navbarToggleHandler = () => setNavbarOpen(!navbarOpen);

  return (
    <div className="flex justify-center w-full relative z-50">
      <header className={`fixed transition-all duration-500 w-full max-w-7xl px-2 sm:px-4 md:px-6 ${sticky ? "top-4" : "top-6 md:top-8"
        }`}>
        <div className={`w-full flex items-center justify-between transition-all duration-500 px-2 py-2 sm:px-4 ${sticky
            ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-purple-500/10 border border-white/50 rounded-full"
            : "bg-white/95 backdrop-blur-md shadow-2xl shadow-purple-900/10 border border-purple-100 rounded-[2.5rem]"
          }`}>
          {/* Left: Logos */}
          <div className="flex min-w-0 items-center gap-2 sm:shrink-0 sm:gap-3">
            <Link href="/" className="flex shrink-0 items-center">
              <div className="relative size-[3.25rem] sm:size-16 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-inner border border-gray-100 transition-transform hover:scale-105">
                <Image
                  src="/images/logo.png"
                  alt="IEM-ICDC 2027 Logo"
                  fill
                  priority
                  sizes="(min-width: 640px) 64px, 52px"
                  className="object-contain p-1"
                />
              </div>
            </Link>
            <Image
              src="/images/sp.png"
              alt="Springer"
              width={2400}
              height={663}
              priority
              className="h-auto w-[5.25rem] min-w-0 object-contain sm:w-28"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center">
            <ul ref={menuRef} className="flex items-center gap-1">
              {menuData.map((menuItem, index) => (
                <li key={index} className="relative group">
                  {menuItem.submenu ? (
                    <>
                      <button className="flex items-center gap-1.5 whitespace-nowrap py-2 px-2.5 text-[0.95rem] font-semibold text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-all">
                        {menuItem.title}
                        <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </button>
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 z-50">
                        <ul className="bg-white shadow-[0_10px_40px_rgba(0,0,0,0.1)] rounded-2xl min-w-[200px] border border-gray-100 p-2">
                          {menuItem.submenu.map((subItem, subIndex) => (
                            <li key={subIndex}>
                              {subItem.newTab ? (
                                <a
                                  href={subItem.path ?? "#"}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block py-2.5 px-4 text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-colors"
                                >
                                  {subItem.title}
                                </a>
                              ) : (
                                <Link
                                  href={subItem.path ?? "#"}
                                  className="block py-2.5 px-4 text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-colors"
                                >
                                  {subItem.title}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : menuItem.newTab ? (
                    <a
                      href={menuItem.path ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block whitespace-nowrap py-2 px-2.5 text-[0.95rem] font-semibold text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-all"
                    >
                      {menuItem.title}
                    </a>
                  ) : (
                    <Link
                      href={menuItem.path ?? "#"}
                      className={`block whitespace-nowrap py-2 px-2.5 text-[0.95rem] font-semibold rounded-full transition-all ${pathname === menuItem.path
                          ? "text-purple-600 bg-purple-50"
                          : "text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                        }`}
                    >
                      {menuItem.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Institute logos and mobile menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4 xl:border-l xl:border-gray-200 xl:pl-4">
            <div className="flex items-center gap-1 sm:gap-2">
              {[
                { src: "/images/iem-logo.png", alt: "IEM Logo" },
                { src: "/images/uem-logo.png", alt: "UEM Logo" },
              ].map(({ src, alt }) => (
                <div key={src} className="relative size-11 overflow-hidden rounded-full border border-gray-100 bg-white shadow-sm sm:size-12">
                  <Image src={src} alt={alt} fill sizes="(min-width: 640px) 48px, 44px" className="object-contain p-0.5" />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={navbarToggleHandler}
              aria-label={navbarOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={navbarOpen}
              aria-controls="mobile-navigation"
              className="rounded-full bg-purple-50 p-2 text-purple-600 transition-colors hover:bg-purple-100 xl:hidden"
            >
              <svg aria-hidden="true" className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {navbarOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <div id="mobile-navigation" className={`absolute top-full left-4 right-4 mt-4 bg-white/95 backdrop-blur-xl shadow-2xl border border-gray-100 rounded-3xl overflow-hidden transition-all duration-300 transform origin-top xl:hidden ${navbarOpen ? "scale-y-100 opacity-100 visible" : "scale-y-0 opacity-0 invisible"
          }`}>
          <div className="p-4 flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
            {menuData.map((menuItem, index) => (
              <div key={index}>
                {menuItem.submenu ? (
                  <div className="flex flex-col">
                    <span className="py-3 px-4 text-[1.05rem] font-semibold text-gray-900 border-b border-gray-50">
                      {menuItem.title}
                    </span>
                    <div className="flex flex-col pl-4 mt-1 space-y-1">
                      {menuItem.submenu.map((subItem, subIndex) => (
                        subItem.newTab ? (
                          <a
                            key={subIndex}
                            href={subItem.path ?? "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setNavbarOpen(false)}
                            className="block py-2.5 px-4 text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-xl"
                          >
                            {subItem.title}
                          </a>
                        ) : (
                          <Link
                            key={subIndex}
                            href={subItem.path ?? "#"}
                            onClick={() => setNavbarOpen(false)}
                            className="block py-2.5 px-4 text-sm font-medium text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-xl"
                          >
                            {subItem.title}
                          </Link>
                        )
                      ))}
                    </div>
                  </div>
                ) : menuItem.newTab ? (
                  <a
                    href={menuItem.path ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setNavbarOpen(false)}
                    className="block py-3 px-4 text-[1.05rem] font-semibold text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-xl"
                  >
                    {menuItem.title}
                  </a>
                ) : (
                  <Link
                    href={menuItem.path ?? "#"}
                    onClick={() => setNavbarOpen(false)}
                    className={`block py-3 px-4 text-[1.05rem] font-semibold rounded-xl ${pathname === menuItem.path
                        ? "text-purple-600 bg-purple-50"
                        : "text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                      }`}
                  >
                    {menuItem.title}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
