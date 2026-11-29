'use client';

import Link from 'next/link';

/** Hero call-to-action buttons for the temp home page. */
export default function HeroCTA() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button
        type="button"
        onClick={() => document.getElementById('enquiry-form-trigger')?.click()}
        className="inline-flex items-center justify-center h-14 px-8 text-lg font-semibold rounded-[var(--radius-md)] bg-sky-700 text-white hover:bg-sky-800 hover:-translate-y-px hover:shadow-[var(--shadow-blue)] transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2"
      >
        Book Free Counselling
      </button>
      <Link
        href="/courses"
        className="inline-flex items-center justify-center h-14 px-8 text-lg font-semibold rounded-[var(--radius-md)] border-[1.5px] border-sky-700 text-sky-700 bg-white hover:bg-sky-50 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-2"
      >
        Explore Courses
      </Link>
    </div>
  );
}
