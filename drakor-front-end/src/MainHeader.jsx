import { useState } from "react";
import { Link , useNavigate } from "react-router";

function MainHeader(){

    /* Navigate */
    const navigate = useNavigate();

    /* STATE */
    const [buttonHamburger , setButtonHamburger] = useState(false);
    const [yearRotate , setYearRotate] = useState(false);
    const [genreRotate , setGenreRotate] = useState(false);

    /* OBJECT DATA */
    const listHamburgerSpan = [
        {id : 1 , style : "translate-y-3 rotate-45"},
        {id : 2 , style : "opacity-0"},
        {id : 3 , style : "-translate-y-3 -rotate-45"}
    ];

    const listNavigationHamburger = [
        {id: 1 , label : "All Drama" , link : "/dramaPage/All Drama"},
        {id: 2 , label : "Top Rated" , link : "/TopRated"},
        {id: 3 , label : "Year" , link : "/Year" , child : [
            {id : 1 , label : "2020" , link : "/dramaPage/Year/2020"},
            {id : 2 , label : "2021" , link : "/dramaPage/Year/2021"},
            {id : 3 , label : "2022" , link : "/dramaPage/Year/2022"},
            {id : 4 , label : "2024" , link : "/dramaPage/Year/2024"},
            {id : 5 , label : "2026" , link : "/dramaPage/Year/2026"},
        ]},
        {id: 4 , label : "Genre" , link : "/Genre" , child : [
            { id: 1, label: "Action", link: "/dramaPage/Genre/Action" },
            { id: 2, label: "Comedy", link: "/dramaPage/Genre/Comedy" },
            { id: 3, label: "Drama", link: "/dramaPage/Genre/Drama" },
            { id: 4, label: "Fantasy", link: "/dramaPage/Genre/Fantasy" },
            { id: 5, label: "Horror", link: "/dramaPage/Genre/Horror" },
            { id: 6, label: "Romance", link: "/dramaPage/Genre/Romance" },
            { id: 7, label: "Slice of Life", link: "/dramaPage/Genre/Slice of Life" },
            { id: 8, label: "Thriller", link: "/dramaPage/Genre/Thriller" }
        ]},
        {id: 5 , label : "Actor/Actress" , link : "/actressPage"},
    ];

    /* RENDER LIST */
    const hamburgerSpanRender = listHamburgerSpan.map((span) =>{
        return(
            <span 
                key={span.id}
                className={`
                    bg-white h-full w-9 block transition-transform duration-300 text-lg
                    ${buttonHamburger ? span.style : ""}
                `}>
            </span>
        );
    });

    const hamburgerNavRenderMobile = listNavigationHamburger.map((label) => {
        return(
            <li 
                key={label.id} 
                className="
                    border-b-2 p-4 bg-blue-heading
                "
            >
                {label.child ? 
                    <>
                        <button 
                            className="
                                flex items-center gap-2
                                cursor-pointer
                                p-1 w-full
                                hover:scale-110 hover:opacity-80
                                active:scale-115
                            "
                            onClick={
                                () => cekRotate(label.label)
                            }
                        >
                            {label.label}
                            <span className={`
                                inline-block transition-all duration-300
                                ${label.label === "Year" && yearRotate ? "rotate-180 max-h-none" : ""}
                                ${label.label === "Genre" && genreRotate ? "rotate-180 max-h-none" : ""} 
                            `}>
                                ▼
                            </span>
                        </button>

                        <ul className={`
                            overflow-hidden transition-all duration-300
                            ${label.label === "Year" && yearRotate ? "max-h-none max-w-none" : "max-h-0 max-w-0 "}
                            ${label.label === "Genre" && genreRotate ? "max-h-none max-w-none" : "max-h-0 max-w-0 "}
                        `}>

                            {label.child.map((child) => (
                                <li 
                                    key={child.id} 
                                    className="
                                        border-b-2 m-2 
                                        cursor-pointer text-center
                                        hover:opacity-50 active:opacity-70
                                    "
                                >

                                    <button 
                                        onClick={() => {
                                            setButtonHamburger(false);
                                            setGenreRotate(false);
                                            setYearRotate(false);
                                            navigate(child.link);
                                        }}
                                    >
                                        {child.label}
                                    </button>

                                </li>
                            ))}

                        </ul>

                    </>
                    :
                    <button
                        onClick={() => {
                            setButtonHamburger(false);
                            navigate(label.link);
                        }}
                        className="
                            p-1 inline-block
                            hover:scale-110 hover:opacity-80
                            active:scale-115
                        "
                    >
                        {label.label}
                    </button>
                }
            </li>
        );
    });

    const hamburgerNavRenderPc = listNavigationHamburger.map((label) => {
        return(
            <li key={label.id} className="relative">
                {label.child ?
                    <>
                        <button 
                            className="flex items-center gap-2
                                cursor-pointer
                                p-1 w-full
                                hover:scale-110 hover:opacity-80
                                active:scale-115
                            "
                            onClick={() => cekRotate(label.label)}
                        >
                            {label.label}
                            <span className={`
                                inline-block transition-all duration-300
                                ${label.label === "Year" && yearRotate ? "rotate-180 max-h-none" : ""}
                                ${label.label === "Genre" && genreRotate ? "rotate-180 max-h-none" : ""} 
                            `}>
                                ▼
                            </span>
                        </button>
                        <ul className={`
                            overflow-hidden
                            transition-all duration-300
                            absolute top-15 z-50 bg-blue-heading
                            ${label.label === "Year" && yearRotate ? "max-h-none max-w-none" : "max-h-0 max-w-0"}
                            ${label.label === "Genre" && genreRotate ? "max-h-none max-w-none" : "max-h-0 max-w-0"}
                        `}>
                            {label.child.map((child) => (
                                <li 
                                    key={child.id} 
                                    className="
                                        border-b-2 m-2 p-3
                                        text-center cursor-pointer 
                                        hover:opacity-50 active:opacity-70
                                        min-w-20
                                    "
                                >
                                    <button onClick={() => {
                                        setGenreRotate(false);
                                        setYearRotate(false);
                                        navigate(child.link);
                                    }}>
                                        {child.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </>
                    : 
                    <Link 
                        to={label.link} 
                        className="
                            p-1 inline-block
                            hover:scale-110 hover:opacity-80
                            active:scale-115
                        "
                    >
                        {label.label}
                    </Link>
                }
            </li>
        );
    });

    /* PENGECEKAN */
    const cekRotate = (label) =>{
        if (label === "Year"){
            if (genreRotate) setGenreRotate(false);
            setYearRotate(!yearRotate);
        }
        else{
            if (yearRotate) setYearRotate(false);
            setGenreRotate(!genreRotate);
        }
    }

    return(
        <header className="
            bg-blue-heading text-white 
            flex justify-between items-center gap-5 
            p-4 h-20
            font-bold text-xl 
            md:text-2xl lg:text-lg xl:text-2xl 
            whitespace-nowrap
        ">
            <button 
                className="hover:opacity-70 active:opacity-50"
                onClick={() => {
                    setButtonHamburger(false);
                    navigate("/");
                }}
            >
                <h1 className="text-2xl font-bold lg:text-4xl">
                    <img src="titleIcon.webp" alt="title Icon" width={170}/>
                </h1>
            </button>

            <div className="flex items-center gap-5">
                <Link to="/SignIn">
                    <button className="
                        bg-pink-button 
                        px-2 py-1 rounded-4xl
                        sm:px-4 text-sm xsm:text-xl
                        hover:scale-105 active:scale-110 active:opacity-50
                        lg:hidden
                    ">
                        Sign In
                    </button>
                </Link>

                <button 
                    className="
                        flex flex-col gap-2 
                        h-7 
                        cursor-pointer hover:scale-105 active:opacity-80 
                        lg:hidden
                    "
                    onClick={() => setButtonHamburger(!buttonHamburger)}
                >
                    {hamburgerSpanRender}
                </button>

            </div>

            <nav 
                className={`
                    flex justify-end
                    absolute right-5 top-23 z-50
                    transition-all duration-300
                    border-2
                    ${buttonHamburger ? "visible opacity-100" : "invisible opacity-0"}
                `}
            >
                <ul>
                    {hamburgerNavRenderMobile}
                </ul>
            </nav>

            <nav className="hidden lg:flex gap-5">
                <ul className="flex gap-10 items-center">
                    {hamburgerNavRenderPc}
                </ul>
                <Link to="/SignIn">
                    <button className="
                        bg-pink-button 
                        px-2 py-1 rounded-lg
                        sm:px-4 text-sm xsm:text-xl
                        hover:scale-105 active:scale-110 active:opacity-50
                        hidden lg:flex
                    ">
                        Sign In
                    </button>
                </Link>
            </nav>

        </header>
    );
}

export default MainHeader;