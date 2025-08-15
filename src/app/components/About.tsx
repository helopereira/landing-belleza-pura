import AboutImg from '../img/AboutImg.png';

export default function About(){
    return(
        <div className={`
             w-full h-screen bg-fit bg-center bg-no-repeat lg:justify-items-end lg:p-0 p-10
        `} style={{backgroundImage: `url(${AboutImg.src})`}} id='sobre'>
            <div className={`
                flex flex-col lg:items-end items-center justify-center lg:pr-48 h-full lg:text-right text-center lg:w-2/5 
            `}>
                <p className="font-[Kalnia] text-5xl font-semibold text-black drop-shadow-sm underline decoration-solid">Sobre a marca</p>
                <p className="font-[Parkinsans] py-5 text-xl">
                    Com preços acessíveis e fórmulas inovadoras, a Belleza Pura 
                    se tornou referência ao lançar a primeira linha de maquiagem de 
                    alto padrão, totalmente livre de ingredientes de origem animal. 
                    E o melhor: com produtos a partir de R$39,99.  Hoje, nossos produtos
                    estão presentes nas penteadeiras de mais de 20 milhões de brasileiros,
                    que confiam nos excelentes resultados proporcionados.
                </p>
            </div>
        </div>
    )
}