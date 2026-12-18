import {Link} from "react-router";
import { useParams } from "react-router";

function ListMovie(){

    /* Object Semua Movie  */
    const allMovies = [
        {
            id: 1,
            title: "Business Proposal",
            genre: ["Comedy", "Romance"],
            image: "/KDRAMA COVER/Business Proposal.jpg",
            link: "/detailBusinessProposal"
        },
        {
            id: 2,
            title: "Can This Love Be Translated",
            genre: ["Comedy"],
            image: "/KDRAMA COVER/Can This Love Be Translated.jpg",
            link: "/detailCanThisLoveBeTranslated"
        },
        {
            id: 3,
            title: "Flex X Cop",
            genre: ["Action", "Comedy"],
            image: "/KDRAMA COVER/Flex X Cop.jpg",
            link: "/detailFlexXCop"
        },
        {
            id: 4,
            title: "A Shop for Killers Season 2",
            genre: ["Action", "Thriller"],
            image: "/KDRAMA COVER/A Shop for Killers Season 2.jpg",
            link: "/detailAShopForKillersSeason2"
        },
        {
            id: 5,
            title: "A Shop for Killers",
            genre: ["Action", "Thriller"],
            image: "/KDRAMA COVER/A Shop for Killers.jpg",
            link: "/detailAShopForKillers"
        },
        {
            id: 6,
            title: "Hospital Playlist 2",
            genre: ["Drama", "Slice of Life"],
            image: "/KDRAMA COVER/Hospital Playlist 2.jpg",
            link: "/detailHospitalPlaylist2"
        },
        {
            id: 7,
            title: "Hospital Playlist",
            genre: ["Slice of Life"],
            image: "/KDRAMA COVER/Hospital Playlist.jpg",
            link: "/detailHospitalPlaylist"
        },
        {
            id: 8,
            title: "In Your Radiant Season",
            genre: ["Drama"],
            image: "/KDRAMA COVER/In Your Radiant Season.jpg",
            link: "/detailInYourRadiantSeason"
        },
        {
            id: 9,
            title: "Itaewon Class",
            genre: ["Drama", "Slice of Life"],
            image: "/KDRAMA COVER/Itaewon Class.jpg",
            link: "/detailItaewonClass"
        },
        {
            id: 10,
            title: "Alchemy of Souls; Light and Shadow",
            genre: ["Fantasy", "Romance"],
            image: "/KDRAMA COVER/Alchemy of Souls; Light and Shadow.jpg",
            link: "/detailAlchemyOfSoulsLightAndShadow"
        },
        {
            id: 11,
            title: "Alchemy of Souls",
            genre: ["Fantasy", "Romance"],
            image: "/KDRAMA COVER/Alchemy of Souls.jpg",
            link: "/detailAlchemyOfSouls"
        },
        {
            id: 12,
            title: "Hellbound 2",
            genre: ["Fantasy", "Horror"],
            image: "/KDRAMA COVER/Hellbound 2.jpg",
            link: "/detailHellbound2"
        },
        {
            id: 13,
            title: "Hellbound",
            genre: ["Horror"],
            image: "/KDRAMA COVER/Hellbound.jpg",
            link: "/detailHellbound"
        },
        {
            id: 14,
            title: "All of Us Are Dead",
            genre: ["Horror", "Thriller"],
            image: "/KDRAMA COVER/All of Us Are Dead.jpg",
            link: "/detailAllOfUsAreDead"
        }
    ];

    /* Params */
    const { title } = useParams();  
    
    /* Filter Movie by Genre */
    const filteredMovies = title === "All Drama" ? 
        allMovies 
        : 
        allMovies.filter((movie) => 
            movie.genre.includes(title)
        );

    /* Render List */
    const renderMovie = filteredMovies.map((movie) => {
        return(
            <li key={movie.id} className="w-full max-w-62.5 mb-2">
                <figure>
                    <Link to={movie.link} className="cursor-pointer active:opacity-80">
                        <img 
                            src={movie.image} 
                            alt={movie.title} 
                            className="w-full aspect-3/4 mb-2 rounded-lg hover:scale-105"/>
                        <figcaption className="truncate">
                            {movie.title}
                        </figcaption>
                    </Link>
                </figure>
            </li>
        );
    });

    return(
        <main className="w-full max-w-full px-4 sm:px-8 py-8">
            <section className="font-bold text-xs sm:text-sm text-blue-heading truncate">
                <h2 className="text-2xl md:text-3xl font-bold text-blue-heading mb-6">{title}</h2>
                <ul className="grid grid-cols-2 xsm:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 justify-items-center gap-4 sm:gap-6">
                    {renderMovie}
                </ul>
            </section>
        </main>
    );
}

export default ListMovie;