import {Link} from "react-router";

function Home(){

    /* LIST OF DRAMA */
    const listDrama = [
        {
            id: 1,
            title: "Can This Love Be Translated",
            image: "KDRAMA COVER/Can This Love Be Translated.jpg",
            link: "/detailCanThisLoveBeTranslated"
        },
        {
            id: 2,
            title: "Business Proposal",
            image: "KDRAMA COVER/Business Proposal.jpg",
            link: "/detailBusinessProposal"
        },
        {
            id: 3,
            title: "Hospital Playlist",
            image: "KDRAMA COVER/Hospital Playlist.jpg",
            link: "/detailHospitalPlaylist"
        },
        {
            id: 4,
            title: "In Your Radiant Season",
            image: "KDRAMA COVER/In Your Radiant Season.jpg",
            link: "/detailInYourRadiantSeason"
        },
        {
            id: 5,
            title: "Itaewon Class",
            image: "KDRAMA COVER/Itaewon Class.jpg",
            link: "/detailItaewonClass"
        },
        {
            id: 6,
            title: "A Shop for Killers",
            image: "KDRAMA COVER/A Shop for Killers.jpg",
            link: "/detailAShopForKillers"
        },
        {
            id: 7,
            title: "Hellbound",
            image: "KDRAMA COVER/Hellbound.jpg",
            link: "/detailHellbound"
        },
        {
            id: 8,
            title: "Alchemy of Souls",
            image: "KDRAMA COVER/Alchemy of Souls.jpg",
            link: "/detailAlchemyOfSouls"
        },
        {
            id: 9,
            title: "All of Us Are Dead",
            image: "KDRAMA COVER/All of Us Are Dead.jpg",
            link: "/detailAllOfUsAreDead"
        },
        {
            id: 10,
            title: "Flex X Cop",
            image: "KDRAMA COVER/Flex X Cop.jpg",
            link: "/detailFlexXCop"
        }
    ];

    /* RENDER */
    const listDramaRender = listDrama.map((drama) => {
        return(
            <li key={drama.id} className="w-full max-w-62.5 mb-2">
                <figure>
                    <Link to={drama.link} className="drama-link">
                        <img 
                            src={drama.image} 
                            alt={drama.title} 
                            className="w-full aspect-3/4 mb-2 rounded-lg"
                            height="250"
                            width="200"
                        />
                        <figcaption>
                            {drama.title}
                        </figcaption>
                    </Link>
                </figure>
            </li>
        );
    });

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

                    <h2 className="text-5xl font-bold">
                        {"Se\u2764ulMate"}
                    </h2>

                    <p>
                        Discover Your Next 
                        <br className="lg:hidden"/>
                        Favorite Drama
                    </p>

                    <Link to="/allDramas">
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
            <section className=" text-blue-text p-4 xsm:m-5 xl-40 font-bold">
                <h2 className="text-2xl mb-10 xl:ml-5 2xl:ml-11">Popular Drama</h2>
                <ul className="grid grid-cols-2 xsm:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 justify-items-center gap-4">
                    {listDramaRender}
                </ul>
            </section>
        </main>
    );
}

export default Home;