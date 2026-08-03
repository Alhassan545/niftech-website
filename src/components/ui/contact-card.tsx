"use client";

import Image from "next/image";
import { Mail, Globe, Clock, MapPin } from "lucide-react";

export function ContactCard() {
  return (
    <div className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <div className="rounded-lg bg-white border border-gray-100 px-2.5 py-1.5 shadow-sm shrink-0">
          <Image
            src="/images/company-logo.png"
            alt="NIFTECH Digital Infrastructure logo"
            width={110}
            height={44}
            className="h-7 w-auto object-contain"
          />
        </div>
        <h3 className="text-base font-bold text-navy-900 leading-tight">
          NIFTECH Digital Infrastructure
        </h3>
      </div>

      <ul className="space-y-4">
        <li className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-cyber-600 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-navy-900">Email</p>
            <a
              href="mailto:info@niftechsl.com"
              className="text-sm text-gray-600 hover:text-cyber-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-500 focus-visible:ring-offset-1 rounded transition-colors"
            >
              info@niftechsl.com
            </a>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <Globe className="w-5 h-5 text-cyber-600 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-navy-900">Website</p>
            <a
              href="https://www.niftechsl.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 hover:text-cyber-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-500 focus-visible:ring-offset-1 rounded transition-colors"
            >
              www.niftechsl.com
            </a>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-cyber-600 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-navy-900">Business Hours</p>
            <p className="text-sm text-gray-600">Monday – Friday</p>
            <p className="text-sm text-gray-600">8:30 AM – 5:30 PM GMT</p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-cyber-600 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-navy-900">Location</p>
            <p className="text-sm text-gray-600">190G Wilkinson Road, Freetown, Sierra Leone</p>
          </div>
        </li>
      </ul>
    </div>
  );
}
