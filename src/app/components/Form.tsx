"use client";

import { useState } from 'react';
import P6 from '../img/P6.png';
import Footer from './Footer';

export default function Form() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
  });

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    if (!formData.nome || !formData.email) {
      alert("Por favor, preencha todos os campos antes de enviar.");
      return;
    }

    e.preventDefault();
    alert("Dados enviados: " + formData.email);
  };

  return (
    <div className="w-full h-max bg-gradient-to-b from-white to-[#5fb35f] flex flex-col justify-center items-center py-6" id="contato">
      <div className="flex flex-col md:flex-row justify-center items-center w-full px-4">
        <div className="flex flex-col items-center justify-center p-8 rounded-lg w-full md:w-1/3">
          <h2 className="text-5xl font-semibold text-black mb-2 font-[Kalnia]">Se interessou?</h2>
          <p className="text-xl text-gray-600 mb-6 font-[Parkinsans]">Entre em contato!</p>
          <form onSubmit={handleSubmit} className="w-full flex flex-col">
            <input
              type="text"
              name="nome"
              placeholder="Nome"
              value={formData.nome}
              onChange={handleChange}
              className="p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              value={formData.email}
              onChange={handleChange}
              className="p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="submit"
              className="
                p-3 mb-4 gap-10 rounded-md bg-black font-[Parkinsans] text-white font-semibold text-xl 
                transition duration-500 hover:shadow-lg hover:text-[#5fb35f]
              "
            >
              Enviar
            </button>
          </form>
        </div>
        <div className="flex justify-center items-center mt-6 md:mt-0">
          <img src={P6.src} alt="Coleção de Maquiagem" className="h-[20rem] md:h-[40rem] w-full object-contain" />
        </div>
      </div>
      <Footer />
    </div>
  );
}
