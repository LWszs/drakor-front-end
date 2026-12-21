import { Outlet } from "react-router";

function SignLayout(){
    return(
        <main
            className="
                h-dvh relative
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

                <Outlet/>
                
            </div>

        </main>
    );
}

export default SignLayout;