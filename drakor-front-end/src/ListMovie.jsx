import { useParams } from "react-router";
import RenderList from "./RenderList";

function ListMovie(){

    /* Object Semua Movie  */
    const allMovies = [
        { id: 1, title: "Business Proposal", genre: ["Comedy", "Romance"], year: 2022, image: "/KDRAMACOVER/BusinessProposal.webp", link: "/detailFilm/business-proposal" },
        { id: 2, title: "Can This Love Be Translated", genre: ["Comedy"], year: 2026, image: "/KDRAMACOVER/CanThisLoveBeTranslated.webp", link: "/detailFilm/can-this-love-be-translated" },
        { id: 3, title: "Flex X Cop", genre: ["Action", "Comedy"], year: 2024, image: "/KDRAMACOVER/FlexXCop.webp", link: "/detailFilm/flex-x-cop" },
        { id: 4, title: "A Shop for Killers Season 2", genre: ["Action", "Thriller"], year: 2026, image: "/KDRAMACOVER/AShopForKillersSeason2.webp", link: "/detailFilm/a-shop-for-killers-season-2" },
        { id: 5, title: "A Shop for Killers", genre: ["Action", "Thriller"], year: 2024, image: "/KDRAMACOVER/AShopForKillers.webp", link: "/detailFilm/a-shop-for-killers" },
        { id: 6, title: "Hospital Playlist 2", genre: ["Drama", "Slice of Life"], year: 2021, image: "/KDRAMACOVER/HospitalPlaylist2.webp", link: "/detailFilm/hospital-playlist-2" },
        { id: 7, title: "Hospital Playlist", genre: ["Slice of Life"], year: 2020, image: "/KDRAMACOVER/HospitalPlaylist.webp", link: "/detailFilm/hospital-playlist" },
        { id: 8, title: "In Your Radiant Season", genre: ["Drama"], year: 2026, image: "/KDRAMACOVER/InYourRadiantSeason.webp", link: "/detailFilm/in-your-radiant-season" },
        { id: 9, title: "Itaewon Class", genre: ["Drama", "Slice of Life"], year: 2020, image: "/KDRAMACOVER/ItaewonClass.webp", link: "/detailFilm/itaewon-class" },
        { id: 10, title: "Alchemy of Souls; Light and Shadow", genre: ["Fantasy", "Romance"], year: 2022, image: "/KDRAMACOVER/AlchemyOfSoulsLightAndShadow.webp", link: "/detailFilm/alchemy-of-souls-light-and-shadow" },
        { id: 11, title: "Alchemy of Souls", genre: ["Fantasy", "Romance"], year: 2022, image: "/KDRAMACOVER/AlchemyOfSouls.webp", link: "/detailFilm/alchemy-of-souls" },
        { id: 12, title: "Hellbound 2", genre: ["Fantasy", "Horror"], year: 2024, image: "/KDRAMACOVER/Hellbound2.webp", link: "/detailFilm/hellbound-2" },
        { id: 13, title: "Hellbound", genre: ["Horror"], year: 2021, image: "/KDRAMACOVER/Hellbound.webp", link: "/detailFilm/hellbound" },
        { id: 14, title: "All of Us Are Dead", genre: ["Horror", "Thriller"], year: 2022, image: "/KDRAMACOVER/AllOfUsAreDead.webp", link: "/detailFilm/all-of-us-are-dead" }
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