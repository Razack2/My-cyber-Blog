"use client"
import { useEffect, useState } from "react";

export default function Footer (){
    const [year, setYear] = useState<string | number>("");

    useEffect(() => {
        setYear(new Date().getFullYear());
         }, []);
    return (
        <div>
        <footer className="bg-gray-900 text-gray-300 py-6 mt-auto">
        <div className="max-w-5xl mx-auto text-center text-base">
          &copy; {year} Cybersec Blog. All rights reserved.
        </div>
      </footer>
        </div>
    );

}