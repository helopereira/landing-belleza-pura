"use client";

import { useState, useEffect } from "react";
import Logo from "../img/Logo.jpg";

export default function Header() { 
  const [scrollY, setScrollY] = useState(0); 

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY); 
    };

    window.addEventListener("scroll", handleScroll); 

    return () => {
      window.removeEventListener("scroll", handleScroll); 
    };
  }, []);

  const scrollToSection = (target: string) => {
    if (typeof window !== "undefined") { 
      const targetElement = document.getElementById(target);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="flex-row fixed w-full h-16 font-[Parkinsans] drop-shadow-md z-10">
      <div
        className={`flex px-6  justify-center md:px-36 md:justify-between bg-white`}>
        {/* Logo */}
        <img src={Logo.src} alt="Belleza Pura" className="h-12 sm:h-14 md:h-16" />

        {/* Menu de navegação (desktop) */}
        <div className="hidden sm:flex justify-center items-center space-x-10 text-xl">
          <button className="relative group hover:font-semibold" onClick={() => scrollToSection("produtos")}>
            Produtos
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C1E1C1] transition-all duration-300 group-hover:w-full" />
          </button>
          <button className="relative group hover:font-semibold" onClick={() => scrollToSection("sobre")}>
            Sobre a Marca
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C1E1C1] transition-all duration-300 group-hover:w-full" />
          </button>
          <button className="relative group hover:font-semibold" onClick={() => scrollToSection("contato")}>
            Contato
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C1E1C1] transition-all duration-300 group-hover:w-full" />
          </button>
        </div>
      </div>

      {/* Menu de navegação (mobile) */}
      <div className={`flex justify-center py-3 text-md items-center space-x-10 bg-gray-100 sm:hidden transition-opacity duration-500 ${
        scrollY > 50 ? "opacity-0 " : "opacity-100 translate-y-0"
      }`}>
        <button className="relative group hover:font-semibold" onClick={() => scrollToSection("produtos")}> Produtos </button>
        <button className="relative group hover:font-semibold" onClick={() => scrollToSection("sobre")}> Sobre a Marca </button>
        <button className="relative group hover:font-semibold" onClick={() => scrollToSection("contato")}> Contato </button>
      </div>
    </div>
  );
}
