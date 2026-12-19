import { useParams } from "react-router";
import RenderList from "./RenderList";

function ListMovie(){

    /* Object Semua Movie  */
    const allMovies = [
        {
            id: 1,
            title: "Business Proposal",
            genre: ["Comedy", "Romance"],
            year: 2022,
            image: "/KDRAMACOVER/BusinessProposal.webp",
            link: "/detailBusinessProposal"
        },
        {
            id: 2,
            title: "Can This Love Be Translated",
            genre: ["Comedy"],
            year: 2026,
            image: "/KDRAMACOVER/CanThisLoveBeTranslated.webp",
            link: "/detailCanThisLoveBeTranslated"
        },
        {
            id: 3,
            title: "Flex X Cop",
            genre: ["Action", "Comedy"],
            year: 2024,
            image: "/KDRAMACOVER/FlexXCop.webp",
            link: "/detailFlexXCop"
        },
        {
            id: 4,
            title: "A Shop for Killers Season 2",
            genre: ["Action", "Thriller"],
            year: 2026,
            image: "/KDRAMACOVER/AShopForKillersSeason2.webp",
            link: "/detailAShopForKillersSeason2"
        },
        {
            id: 5,
            title: "A Shop for Killers",
            genre: ["Action", "Thriller"],
            year: 2024,
            image: "/KDRAMACOVER/AShopForKillers.webp",
            link: "/detailAShopForKillers"
        },
        {
            id: 6,
            title: "Hospital Playlist 2",
            genre: ["Drama", "Slice of Life"],
            year: 2021,
            image: "/KDRAMACOVER/HospitalPlaylist2.webp",
            link: "/detailHospitalPlaylist2"
        },
        {
            id: 7,
            title: "Hospital Playlist",
            genre: ["Slice of Life"],
            year: 2020,
            image: "/KDRAMACOVER/HospitalPlaylist.webp",
            link: "/detailHospitalPlaylist"
        },
        {
            id: 8,
            title: "In Your Radiant Season",
            genre: ["Drama"],
            year: 2026,
            image: "/KDRAMACOVER/InYourRadiantSeason.webp",
            link: "/detailInYourRadiantSeason"
        },
        {
            id: 9,
            title: "Itaewon Class",
            genre: ["Drama", "Slice of Life"],
            year: 2020,
            image: "/KDRAMACOVER/ItaewonClass.webp",
            link: "/detailItaewonClass"
        },
        {
            id: 10,
            title: "Alchemy of Souls; Light and Shadow",
            genre: ["Fantasy", "Romance"],
            year: 2022,
            image: "/KDRAMACOVER/AlchemyOfSoulsLightAndShadow.webp",
            link: "/detailAlchemyOfSoulsLightAndShadow"
        },
        {
            id: 11,
            title: "Alchemy of Souls",
            genre: ["Fantasy", "Romance"],
            year: 2022,
            image: "/KDRAMACOVER/AlchemyOfSouls.webp",
            link: "/detailAlchemyOfSouls"
        },
        {
            id: 12,
            title: "Hellbound 2",
            genre: ["Fantasy", "Horror"],
            year: 2024,
            image: "/KDRAMACOVER/Hellbound2.webp",
            link: "/detailHellbound2"
        },
        {
            id: 13,
            title: "Hellbound",
            genre: ["Horror"],
            year: 2021,
            image: "/KDRAMACOVER/Hellbound.webp",
            link: "/detailHellbound"
        },
        {
            id: 14,
            title: "All of Us Are Dead",
            genre: ["Horror", "Thriller"],
            year: 2022,
            image: "/KDRAMACOVER/AllOfUsAreDead.webp",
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

    return(
        <RenderList listData={filteredMovies} title={Title} />
    );
}

export default ListMovie;