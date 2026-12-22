import {Link} from "react-router";
import RenderList from "./RenderList";

function Home(){

    /* LIST OF DRAMA */
    const listDrama = [
        { id: 1, title: "Can This Love Be Translated", image: "/KDRAMACOVER/CanThisLoveBeTranslated.webp", link: "/detailFilm/can-this-love-be-translated" },
        { id: 2, title: "Business Proposal", image: "/KDRAMACOVER/BusinessProposal.webp", link: "/detailFilm/business-proposal" },
        { id: 3, title: "Hospital Playlist", image: "/KDRAMACOVER/HospitalPlaylist.webp", link: "/detailFilm/hospital-playlist" },
        { id: 4, title: "In Your Radiant Season", image: "/KDRAMACOVER/InYourRadiantSeason.webp", link: "/detailFilm/in-your-radiant-season" },
        { id: 5, title: "Itaewon Class", image: "/KDRAMACOVER/ItaewonClass.webp", link: "/detailFilm/itaewon-class" },
        { id: 6, title: "A Shop for Killers", image: "/KDRAMACOVER/AShopForKillers.webp", link: "/detailFilm/a-shop-for-killers" },
        { id: 7, title: "Hellbound", image: "/KDRAMACOVER/Hellbound.webp", link: "/detailFilm/hellbound" },
        { id: 8, title: "Alchemy of Souls", image: "/KDRAMACOVER/AlchemyOfSouls.webp", link: "/detailFilm/alchemy-of-souls" },
        { id: 9, title: "All of Us Are Dead", image: "/KDRAMACOVER/AllOfUsAreDead.webp", link: "/detailFilm/all-of-us-are-dead" },
        { id: 10, title: "Flex X Cop", image: "/KDRAMACOVER/FlexXCop.webp", link: "/detailFilm/flex-x-cop" }
    ];

    return(
        <main className="min-h-(calc(100dvh-80px)) flex-col">
            <section className="relative min-h-87.5 flex items-end
                before:content-['']
                before:absolute before:inset-0 before:-z-10
                before:bg-main-mobile
                before:bg-cover before:bg-center before:bg-no-repeat
                before:brightness-60
                xsm:before:bg-main-tablet
                sm:before:bg-main-desktop
                sm:before:bg-bottom
                sm:bg-linear-to-r from-black via-black/70 to-transparent
                ">

                <div className="text-white p-4 xsm:m-5 lg:text-3xl lg:space-y-5 xl:ml-40">

                    <h2 className="text-3xl font-bold">
                        {"Se\u2764ulMate"}
                    </h2>

                    <p className="text-2xl">
                        Discover Your Next 
                        <br className="lg:hidden"/>
                        Favorite Drama
                    </p>

                    <Link to="/dramaPage/All Drama">
                        <button className="
                            bg-pink-button text-black 
                            px-6 py-2 rounded-lg mt-2 
                            xl:px-10 font-bold
                            hover:scale-105 active:scale-110 active:opacity-80
                        ">
                            Explore Drama
                        </button>
                    </Link>
                </div>

            </section>
            <RenderList listData={listDrama} title="Popular Drama"/>
        </main>
    );
}

export default Home;