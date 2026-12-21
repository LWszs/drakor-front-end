import { useState } from "react";
import { FaEye , FaEyeSlash } from "react-icons/fa";
import { toast } from "sonner";

function SignUp(){

    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [confirmPassword , setConfirmPassword] = useState("");
    const [passwordEye , setPasswordEye] = useState(false);
    const [confirmPasswordEye , setConfirmPasswordEye] = useState(false);

    function submit(event){
        event.preventDefault();
        const isValidPassword = /^[a-zA-Z\s]+$/.test(password.trim());
        const isValidConfirmPassword = /^[a-zA-Z\s]+$/.test(confirmPassword.trim());

        if (!(isValidPassword)){
            toast.warning("Password tidak boleh ada simbol");
        }
        else if (!(isValidConfirmPassword)){
            toast.warning("Confirm Password tidak boleh ada simbol");
        }
        else if (!(password === confirmPassword)){
            toast.warning("Password dan Confirm Password tidak sama");
        }
        else{
            toast.success("Password sudah mengikuti standar");
        }
    }

    return(
        <form 
            onSubmit={(event) => submit(event)}
            className="flex flex-col font-bold w-full sm:w-[80%] md:w-[70%]"
        >
            
            <label 
                htmlFor="email" 
                className="text-2xl"
            >
                Email
            </label>
            <input 
                type="email" 
                id="email"
                required 
                placeholder="Enter Your Email"
                value={email} 
                onChange={(event) => setEmail(event.target.value)}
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

            <br />

            <label htmlFor="confirmPassword" className="text-2xl">Confirm Password</label>
            <div 
                className="
                    relative
                    flex items-center
                    border-gray-300 border-2 rounded-lg
                    focus-within:border-blue-heading
                "
            >
                <input 
                    type={confirmPasswordEye ? "text" : "password"} 
                    id="confirmPassword" 
                    name="confirmPassword" 
                    minLength="8" 
                    placeholder="Confirm Your Password" 
                    required
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className="p-2 text-sm sm:text-xl border-none focus:outline-none"
                />
                {passwordEye ? 
                    <FaEyeSlash 
                        className="
                            absolute right-3 w-5 hover:opacity-80 active:opacity-50
                        "
                        onClick={() => setConfirmPasswordEye(!confirmPasswordEye)}
                    />
                    :
                    <FaEye 
                        className="absolute right-3 w-5 hover:opacity-80 active:opacity-50"
                        onClick={() => setConfirmPasswordEye(!confirmPasswordEye)}
                    />
                }
            </div>

            <br />

            <button
                type="submit" 
                className="
                    bg-blue-heading-hover
                    text-white text-xl
                    rounded-3xl p-2
                    hover:opacity-80 active:scale-95
                "
            >
                Sign Up
            </button>

        </form>
    );
}

export default SignUp;