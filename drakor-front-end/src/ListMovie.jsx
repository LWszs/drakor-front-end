import {Link} from "react-router";
import { useParams } from "react-router";

function ListMovie(){

    /* Object Semua Movie  */
    const allMovies = [
        {
            id: 1,
            title: "Business Proposal",
            genre: ["Comedy", "Romance"],
            year: 2022,
            image: "/KDRAMA COVER/BusinessProposal.jpg",
            link: "/detailBusinessProposal"
        },
        {
            id: 2,
            title: "Can This Love Be Translated",
            genre: ["Comedy"],
            year: 2026,
            image: "/KDRAMA COVER/CanThisLoveBeTranslated.jpg",
            link: "/detailCanThisLoveBeTranslated"
        },
        {
            id: 3,
            title: "Flex X Cop",
            genre: ["Action", "Comedy"],
            year: 2024,
            image: "/KDRAMA COVER/FlexXCop.jpg",
            link: "/detailFlexXCop"
        },
        {
            id: 4,
            title: "A Shop for Killers Season 2",
            genre: ["Action", "Thriller"],
            year: 2026,
            image: "/KDRAMA COVER/AShopForKillersSeason2.jpg",
            link: "/detailAShopForKillersSeason2"
        },
        {
            id: 5,
            title: "A Shop for Killers",
            genre: ["Action", "Thriller"],
            year: 2024,
            image: "/KDRAMA COVER/AShopForKillers.jpg",
            link: "/detailAShopForKillers"
        },
        {
            id: 6,
            title: "Hospital Playlist 2",
            genre: ["Drama", "Slice of Life"],
            year: 2021,
            image: "/KDRAMA COVER/HospitalPlaylist2.jpg",
            link: "/detailHospitalPlaylist2"
        },
        {
            id: 7,
            title: "Hospital Playlist",
            genre: ["Slice of Life"],
            year: 2020,
            image: "/KDRAMA COVER/HospitalPlaylist.jpg",
            link: "/detailHospitalPlaylist"
        },
        {
            id: 8,
            title: "In Your Radiant Season",
            genre: ["Drama"],
            year: 2026,
            image: "/KDRAMA COVER/InYourRadiantSeason.jpg",
            link: "/detailInYourRadiantSeason"
        },
        {
            id: 9,
            title: "Itaewon Class",
            genre: ["Drama", "Slice of Life"],
            year: 2020,
            image: "/KDRAMA COVER/ItaewonClass.jpg",
            link: "/detailItaewonClass"
        },
        {
            id: 10,
            title: "Alchemy of Souls; Light and Shadow",
            genre: ["Fantasy", "Romance"],
            year: 2022,
            image: "/KDRAMA COVER/AlchemyOfSoulsLightAndShadow.jpg",
            link: "/detailAlchemyOfSoulsLightAndShadow"
        },
        {
            id: 11,
            title: "Alchemy of Souls",
            genre: ["Fantasy", "Romance"],
            year: 2022,
            image: "/KDRAMA COVER/AlchemyOfSouls.jpg",
            link: "/detailAlchemyOfSouls"
        },
        {
            id: 12,
            title: "Hellbound 2",
            genre: ["Fantasy", "Horror"],
            year: 2024,
            image: "/KDRAMA COVER/Hellbound2.jpg",
            link: "/detailHellbound2"
        },
        {
            id: 13,
            title: "Hellbound",
            genre: ["Horror"],
            year: 2021,
            image: "/KDRAMA COVER/Hellbound.jpg",
            link: "/detailHellbound"
        },
        {
            id: 14,
            title: "All of Us Are Dead",
            genre: ["Horror", "Thriller"],
            year: 2022,
            image: "/KDRAMA COVER/AllOfUsAreDead.jpg",
            link: "/detailAllOfUsAreDead"
        }
    ];

    /* Params */
    const { Type, Title } = useParams();  
    
    /* Filter Movie by Genre */
    const filteredMovies = Type === "All Drama" ? 
        allMovies 
        : 
        Type === "Genre" ? 
            allMovies.filter((movie) => movie.genre.includes(Title))
            : 
            allMovies.filter((movie) => movie.year === parseInt(Title))
    ;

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
                <h2 className="text-2xl md:text-3xl font-bold text-blue-heading mb-6">{Title}</h2>
                <ul className="grid grid-cols-2 xsm:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 justify-items-center gap-4 sm:gap-6">
                    {renderMovie}
                </ul>
            </section>
        </main>
    );
}

export default ListMovie;