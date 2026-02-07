import { CardBlock } from "./CardBlock"

export const MainContent = () =>{
    return(
        <section className={`w-full bg-white`}>
            <div className={`w-full xl:w-[1200px] py-[25px] px-[15px] lg:p-[40px]`}>
                <CardBlock />
            </div>
        </section>
    )
}