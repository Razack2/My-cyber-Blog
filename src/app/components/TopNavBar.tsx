import React from "react";
import Link from "next/link"

const TopNavBar=()=>{
    return (
        <>
        <div>
        <header className="bg-gray-900 text-white shadow-md">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight mb-4 sm:mb-0">
            Razack CyberSec collection
          </h1>

          {/* Navigation */}
          <nav>
            <ul className="flex space-x-6 text-blue-400 font-medium">
              <li className="hover:text-blue-200 transition-colors">
                <Link href="/">Home</Link>
              </li>
              <li className="hover:text-blue-200 transition-colors">
                <Link href="/about">About</Link>
              </li>
              <li className="hover:text-blue-200 transition-colors">
                <Link href="/Topic">Topics Covered</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      </div>
        </>
    );
}
export default TopNavBar;