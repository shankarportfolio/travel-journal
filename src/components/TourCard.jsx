import { TourData } from '../data/data';
import { MainCard } from "./MainCard";

export const TourCard = () =>{
    return(
        <>
            {
                TourData.map(tourdata =>(
                    <MainCard key={tourdata.id} TourImg={tourdata.img.src} TourImgAlt={tourdata.img.alt} TourCountry={tourdata.country} MapLink={tourdata.googleMapsLink} TourTitle={tourdata.title} TourDates={tourdata.dates} TourDetails={tourdata.text} />
                ))
            }
        </>
    )
}