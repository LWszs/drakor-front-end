import {Link} from "react-router";
import {FaChevronLeft , FaEye , FaEyeSlash} from "react-icons/fa"
import {useState} from "react";
import { toast } from "sonner";

function SignIn(){

    /* STATE */
    const [passwordEye , setPasswordEye] = useState(false);
    const [name , setName] = useState("");
    const [password , setPassword] = useState("");

    /* LIST */
    const listButtonContinue = [
        {id : 1 , src : "logo-google.webp" , name : "Google"},
        {id : 2 , src : "logo-apple.webp" , name : "Apple"},
        {id : 3 , src : "logo-kakaotalk.webp" , name : "Kakao Talk"},
    ];

    /* RENDER */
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

    /* FUNCTION */
    function submit(event){
        event.preventDefault();
        const isValidName = /^[a-zA-Z\s]+$/.test(name.trim());
        const isValidPassword = /^[a-zA-Z\s]+$/.test(password.trim());

        if (!(isValidName)){
            toast.warning("Username tidak boleh ada simbol");
        }
        else if (!(isValidPassword)){
            toast.warning("Password tidak boleh ada simbol")
        }
    }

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
                            <p className="text-4xl ">Welcome Back</p>
                            <p className="w-[70%] text-base opacity-80">Sign In to continue your journey with {"Se\u2764ulMate"}</p>
                        </h1>

                    </header>

                    <form onSubmit={(event) => submit(event)} className="flex flex-col font-bold w-full sm:w-[80%] md:w-[70%]">

                        <label htmlFor="username" className="text-2xl">Username</label>
                        <input 
                            type="text" 
                            id="username" 
                            name="username" 
                            required 
                            placeholder="Enter Your Name"
                            value={name} 
                            onChange={(event) => setName(event.target.value)}
                            className="
                                p-2 text-sm sm:text-xl
                                border-gray-300 border-2 rounded-lg
                                focus:border-blue-heading
                            "
                        />
                        
                        <br />

                        <label htmlFor="password" className="text-2xl">Password</label>
                        <div 
                            className="
                                relative
                                flex items-center
                                border-gray-300 border-2 rounded-lg
                                focus-within:border-blue-heading
                            "
                        >
                            <input 
                                type={passwordEye ? "text" : "password"} 
                                id="password" 
                                name="password" 
                                minLength="8" 
                                placeholder="Enter Your Password" 
                                required
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                className="p-2 text-sm sm:text-xl border-none focus:outline-none"
                            />
                            {passwordEye ? 
                                <FaEyeSlash 
                                    className="
                                        absolute right-3 w-5 hover:opacity-80 active:opacity-50
                                    "
                                    onClick={() => setPasswordEye(!passwordEye)}
                                />
                                :
                                <FaEye 
                                    className="absolute right-3 w-5 hover:opacity-80 active:opacity-50"
                                    onClick={() => setPasswordEye(!passwordEye)}
                                />
                            }
                        </div>

                        <br/>

                        <button 
                            type="submit" 
                            className="
                                bg-blue-heading-hover
                                text-white text-xl
                                rounded-3xl p-2
                                hover:opacity-80 active:scale-95
                            "
                        >
                            Sign In
                        </button>

                    </form>

                    <section className="flex flex-col items-center gap-5">
                        <h2 className="text-lg font-bold opacity-80">
                            or continue with
                        </h2>
                        <div className="font-bold flex gap-4">
                            {listButtonContinueRender}
                        </div>
                    </section>

                    <footer className="text-base text-center mt-4">
                        <p>Dont Have Account ? &nbsp;
                            <Link to="/signup" className="text-blue-500 hover:underline active:opacity-50">
                                Sign Up
                            </Link>
                        </p>
                    </footer>

                </section>
            </div>

        </main>
    );
}

export default SignIn;