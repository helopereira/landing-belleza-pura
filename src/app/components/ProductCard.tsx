

interface productProps{
    src: string;
    alt: string;
    desc: string;
    txt: string;
}

export default function ProductCard (Props: productProps){
    return(
        <div className='min-w-[40vh] w-[50vh] bg-slate-300/50 p-5 rounded-xl flex flex-col h-[auto]'>
            <img src={Props.src} alt={Props.alt} className='rounded-3xl h-[40vh] object-cover object-center'/>
            <p className='pt-3 font-[Parkinsans] text-xl font-medium'>{Props.desc}</p>
            <p className='py-3 font-[Parkinsans] text-xl'>{Props.txt}</p>
            <button className={`
                    p-3 gap-10 rounded-md bg-[#C1E1C1] font-[Parkinsans] text-white font-semibold text-xl mt-auto 
                    transition duration-500 hover:shadow-lg hover:text-[#5fb35f] 
            `}>
                <span className="pr-4">Saiba Mais</span>
                <i className="fas fa-plus"/>
            </button>
        </div>   
    )
}