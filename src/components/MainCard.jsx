import { Link } from "react-router-dom";
import LocationMarker from '../assets/images/marker.svg'

export const MainCard = ({TourImg, TourImgAlt, TourCountry, MapLink, TourTitle, TourDates, TourDetails}) =>{
    return(
        <div className={`w-full lg:w-[calc(50%-15px)] lg:[&:nth-child(odd)]:mr-[15px] lg:[&:nth-child(even)]:ml-[15px] flex items-start justify-start flex-wrap rounded-[5px] cardblock mb-[45px] last:mb-0`}>
            <div className={`w-[125px] rounded-[5px] overflow-hidden`}>
                <img src={TourImg} alt={TourImgAlt} width={125} height={168} className="w-full h-[168px] object-cover" />
            </div>
            <div className={`w-[calc(100%-125px)] py-[10px] pr-[15px] pl-[25px]`}>
                <div className="w-full flex items-center justify-start">
                    <div className={`flex items-center justify-start`}>
                        <img src={LocationMarker} alt="location marker" width={7} height={9} className={`w-auto h-auto`} />
                        <span className={`interfont text-[8px] md:text-[10px] text-[#2B283A] text-noraml uppercase tracking-[2px] inline-block leading-[15px] ml-[10px]`}>{TourCountry}</span>
                    </div>
                    <Link to={MapLink} target="_blank" className={`interfont text-[10px] leading-[15px] text-[#918E9B] underline hover:no-underline ml-[10px]`}>View on Google Maps</Link>
                </div>
                <h3 className={`interfont text-[18px] leading-[28px] md:text-[25px] md:leading-[30px] font-bold text-[#2B283A] mt-[5px] mb-[8px] md:mt-[5px] md:mb-[15px]`}>{TourTitle}</h3>
                <h4 className={`interfont text-[8px] md:text-[10px] leading-[11px] font-bold text-[#2B283A] mt-[0] mb-[10px]`}>{TourDates}</h4>
                <p className={`interfont text-[10px] leading-[15px] xl:text-[12px] xl:leading-[22px] font-normal text-[#2B283A] m-0`}>{TourDetails}</p>
            </div>
        </div>
    )
}