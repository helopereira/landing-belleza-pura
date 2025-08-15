"use client";

import HeroImg from '../img/HeroImg.png';

export default function Hero(){
    
    const scrollToSection = () => {
      if (typeof window !== "undefined") { 
        const targetElement = document.getElementById("produtos");
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    return(
        <div className={`
             w-full h-screen bg-fill bg-center lg:text-left text-center
        `} style={{backgroundImage: `url(${HeroImg.src})`}}>
            <div className={`
                flex flex-col lg:items-start justify-center lg:pl-48 h-full lg:p-0 p-10
            `}>
                <p className="font-[Kalnia] text-5xl font-semibold text-[#C1E1C1] drop-shadow-sm">Belleza Pura</p>
                <p className="font-[Parkinsans] py-5 text-xl">A maior em sustentabilidade, inovação e beleza.</p>
                <button className={`
                    p-3 gap-10 rounded-md  bg-[#C1E1C1] font-[Parkinsans] text-white font-semibold text-xl 
                    transition duration-500 hover:shadow-lg hover:text-[#5fb35f]
                `} onClick={scrollToSection}>
                    <span className="pr-4">Conheça nossa linha de produtos veganos</span>
                    <i className="fas fa-arrow-right hover:animate-pulse"/>
                </button>
            </div>
        </div>
    )
}