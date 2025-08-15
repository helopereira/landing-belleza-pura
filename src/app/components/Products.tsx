import P1 from '../img/P1.png';
import P2 from '../img/P2.png';
import P3 from '../img/P3.png';
import P4 from '../img/P4.png';

import CarouselImg from '../img/CarouselImg.png';
import ProductCard from './ProductCard';
import React from 'react';

const produtos = [
  {
    src: P1.src,
    alt: "Sombra",
    desc: "Paleta de sombra - Belleza #1",
    txt: "Sombra de longa duração, fácil aplicação e acabamento perfeito.",
  },
  {
    src: P2.src,
    alt: "Delineador",
    desc: "Kit de delineadores",
    txt: "Delineado preciso e resistente o dia todo, sem borrar.",
  },
  {
    src: P3.src,
    alt: "Base",
    desc: "Base - Cobertura Média",
    txt: "Base suave e confortável, com cobertura média para o dia a dia.",
  },
  {
    src: P4.src,
    alt: "Rímel",
    desc: "Rímel Volume Máximo",
    txt: "Rímel que aumenta o volume e define seus cílios sem aglomerar.",
  },
  {
    src: P1.src,
    alt: "Sombra",
    desc: "Paleta de sombra - Belleza #1",
    txt: "Sombra de longa duração, fácil aplicação e acabamento perfeito.",
  },
  {
    src: P2.src,
    alt: "Delineador",
    desc: "Kit de delineadores",
    txt: "Delineado preciso e resistente o dia todo, sem borrar.",
  },
  {
    src: P3.src,
    alt: "Base",
    desc: "Base - Cobertura Média",
    txt: "Base suave e confortável, com cobertura média para o dia a dia.",
  },
  {
    src: P4.src,
    alt: "Rímel",
    desc: "Rímel Volume Máximo",
    txt: "Rímel que aumenta o volume e define seus cílios sem aglomerar.",
  },
];

export default function Products() {
  return (
    <div
      className="object-contain bg-center bg-no-repeat flex-row"
      style={{ backgroundImage: `url(${CarouselImg.src})` }}
      id='produtos'
    >
      <div className="flex flex-col items-center text-center py-10">
        <p className="font-[Kalnia] text-4xl font-semibold text-[#5fb35f] pt-10">
          Best Sellers
        </p>
        <p className="font-[Parkinsans] text-2xl text-gray-600">
          Os mais queridos da marca!
        </p>
      </div>

      {/* Flex container para os cards com rolagem horizontal */}
      <div className="flex gap-10 px-10 justify-start overflow-x-auto w-full">
        {produtos.map((produto, index) => (
          <ProductCard
            key={index} // Chave única
            src={produto.src}
            alt={produto.alt}
            desc={produto.desc}
            txt={produto.txt}
          />
        ))}
      </div>
    </div>
  );
}
