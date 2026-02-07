import WorldGlobeIcon from '../assets/images/world-globe.svg'

export const Header = () =>{
    return(
        <header className={`w-full bg-[#F55A5A] py-[15px] px-[15]`}>
            <div className={`w-full flex items-center justify-center`}>
                <img src={WorldGlobeIcon} alt="My Travel Journal Logo" width={24} height={24} />
                <span className={`interfont text-sm text-white font-medium ml-[10px] lg:tracking-[-1px]`}>my travel journal.</span>
            </div>
        </header>
    )
}