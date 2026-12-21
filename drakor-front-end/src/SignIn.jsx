import {FaEye , FaEyeSlash} from "react-icons/fa"
import {useState} from "react";
import { toast } from "sonner";

function SignIn(){

    /* STATE */
    const [passwordEye , setPasswordEye] = useState(false);
    const [name , setName] = useState("");
    const [password , setPassword] = useState("");

    /* FUNCTION */
    function submit(event){
        event.preventDefault();
        const isValidName = /^[a-zA-Z\s]+$/.test(name.trim());
        const isValidPassword = /^[a-zA-Z\s]+$/.test(password.trim());

        if (!(isValidName)){
            toast.warning("Username tidak boleh ada simbol");
        }
        else if (!(isValidPassword)){
            toast.warning("Password tidak boleh ada simbol");
        }
        else{
            toast.success("Password sudah mengikuti standar")
        }
    }

    return(
        <form 
            onSubmit={(event) => submit(event)} 
            className="flex flex-col font-bold w-full sm:w-[80%] md:w-[70%]"
        >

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
    );
}

export default SignIn;