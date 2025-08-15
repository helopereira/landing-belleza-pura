import Socials from '../img/Socials.png';
import logo from '../img/logo.png';

export default function Footer() {
  return (
    <div className="flex flex-col justify-center items-center p-3">
      <div className="flex justify-center items-center w-full py-5 gap-6">
        <div className="flex flex-col justify-center items-center">
          <p className="text-md font-[Parkinsans]">Nos acompanhe em nossas redes</p>
          <img src={Socials.src} alt="Redes Sociais" />
        </div>
        <div className="h-16 w-[1px] bg-black"></div>
        <img src={logo.src} alt="Logo Belleza Pura" className="h-8" />
      </div>
      <p className="text-sm font-[Parkinsans] font-semibold">© Todos os direitos reservados</p>
    </div>
  );
}
