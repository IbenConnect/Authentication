import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-10 border-blue-500 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 grid gap-8 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Home</h2>
          <p className="mt-2 text-sm text-slate-500">
            Building secure and scalable experiences with Iben.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide ">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-2 text-sm shadow rounded mt-1 space-x-8 h-30 items-center w-25 justify-center">
            <li>
              <Link to="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/sign-in" className="hover:underline">
                Sign In
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
            Follow Us
          </h3>
          <div className="shadow rounded flex mt-1 space-x-8 h-7 items-center w-40 justify-center">
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="text-slate-500 hover:text-blue-500"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6.11c-.77.35-1.6.58-2.47.69a4.29 4.29 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04 4.27 4.27 0 0 0-7.29 3.89 12.1 12.1 0 0 1-8.78-4.45 4.27 4.27 0 0 0 1.32 5.7 4.25 4.25 0 0 1-1.93-.53v.05a4.28 4.28 0 0 0 3.42 4.19 4.3 4.3 0 0 1-1.92.07 4.28 4.28 0 0 0 3.99 2.96A8.57 8.57 0 0 1 2 19.54a12.09 12.09 0 0 0 6.56 1.92c7.88 0 12.2-6.52 12.2-12.17 0-.19-.01-.39-.02-.58a8.7 8.7 0 0 0 2.14-2.22z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="text-slate-500 hover:text-blue-600"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.2 3-3.2.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12" />
              </svg>
            </a>
            <a
              href="https://github.com"
              aria-label="GitHub"
              className="text-slate-500 hover:text-slate-900"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.48 2 2 6.65 2 12.3c0 4.55 2.87 8.4 6.84 9.76.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.2-1.1-1.53-1.1-1.53-.9-.64.07-.63.07-.63 1 .07 1.54 1.05 1.54 1.05.9 1.59 2.35 1.13 2.93.86.1-.67.35-1.13.64-1.4-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.38-2.03 1-2.74-.1-.26-.44-1.3.1-2.7 0 0 .83-.27 2.75 1.04a9.34 9.34 0 0 1 5 0c1.92-1.31 2.75-1.04 2.75-1.04.54 1.4.2 2.44.1 2.7.62.71 1 1.62 1 2.74 0 3.93-2.34 4.8-4.57 5.06.36.32.69.94.69 1.9v2.82c0 .26.18.58.69.48A10.3 10.3 0 0 0 22 12.3C22 6.65 17.52 2 12 2Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-blue-500 py-4 text-center text-xs text-slate-500">
        <h1 className="text-white font-medium">
          {" "}
          © {new Date().getFullYear()} Imoh Ben. All rights reserved.
        </h1>
      </div>
    </footer>
  );
}
