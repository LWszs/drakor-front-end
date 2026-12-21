import { Outlet } from "react-router";
import { Link , useLocation } from "react-router";
import {FaChevronLeft } from "react-icons/fa";

function SignLayout(){

    /* PATHNAME */
    const {pathname} = useLocation();

    /* JUDUL */
    const title = pathname === "/SignIn" ? "Sign In" : "Sign Up";

    const desc = pathname === "/SignIn" ? 
        `Log In to continue your journey with ${"Se\u2764ulMate"}` 
        : 
        `Join ${"Se\u2764ulMate"} and start exploring your favorite drama`
    ;

    /* LIST */
    const listButtonContinue = [
        {id : 1 , src : "logo-google.webp" , name : "Google"},
        {id : 2 , src : "logo-apple.webp" , name : "Apple"},
        {id : 3 , src : "logo-kakaotalk.webp" , name : "Kakao Talk"},
    ];

    /* RENDER LIST */
    const listButtonContinueRender = listButtonContinue.map((button) =>{
        return(
            <button 
                key={button.id} 
                className="
                    text-sm lg:text-xl flex items-center justify-center 
                    gap rounded-4xl bg-gray-200 p-1 px-3
                    hover:scale-105 active:scale-95
                "
            >
                <img 
                    src={button.src} 
                    alt={button.name}
                    width={30}
                />
                <p>
                    {button.name}
                </p>
            </button>
        );
    });

    return(
        <main
            className="
                min-h-dvh relative
                lg:flex lg:justify-center lg:items-center
                lg:bg-main-signIn lg:bg-center lg:bg-no-repeat lg:bg-cover
            "
        >
            
            <div className="xl:w-[65dvw] lg:w-[90dvw] min-h-125 max-h-[90%] flex">

                <section 
                    className="
                        flex-1
                        rounded-l-2xl
                        hidden lg:block
                    "
                >
                    <img src="signin.jpeg" alt="signin" className="rounded-l-2xl h-full w-full"/>
                </section>

                <section className="
                    h-dvh lg:h-auto
                    relative flex-1 flex flex-col 
                    justify-evenly items-center
                    bg-white text-blue-text
                    p-4 text-2xl rounded-2xl
                    bg-main-signIn bg-no-repeat bg-cover
                    lg:text-3xl lg:rounded-l-none lg:bg-none
                "> 
                    <header className="mb-2 mt-10 font-bold">

                        <button className="
                            flex items-center cursor-pointer
                            absolute opacity-80 top-0 right-0
                            p-3 m-2 text-sm rounded-2xl
                            transition-all duration-300
                            hover: backdrop-blur-3xl hover:bg-gray-100
                        ">
                            <Link to="/">
                                <FaChevronLeft className="inline"/> Back To Home
                            </Link>
                        </button>

                        <h1
                            className="
                                flex flex-col items-center justify-center gap-3
                                text-blue-text text-center 
                                mb-1 ml-1
                            "
                        >
                            <p className="text-4xl ">{title}</p>
                            <p className="w-[70%] text-base opacity-80">{desc}</p>
                        </h1>

                    </header>

                    <Outlet/>

                    <section className="flex flex-col items-center gap-5">
                        <h2 className="text-lg font-bold opacity-80">
                            or continue with
                        </h2>
                        <div className="font-bold flex gap-4">
                            {listButtonContinueRender}
                        </div>
                    </section>

                    <footer className="text-base text-center mt-4">
                        {pathname === "/SignIn" ? 
                            <p>Dont Have Account ? &nbsp;
                                <Link to="/SignUp" className="text-blue-500 hover:underline active:opacity-50">
                                    Sign Up
                                </Link>
                            </p>
                            : 
                            <p>Already Have Account ? &nbsp;
                                <Link to="/SignIn" className="text-blue-500 hover:underline active:opacity-50">
                                    Sign In
                                </Link>
                            </p>
                        }
                    </footer>

                </section>

            </div>

        </main>
    );
}

export default SignLayout;