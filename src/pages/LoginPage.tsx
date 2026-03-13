
import { useToast } from "@src/context/ToastContext";
import { useEffect, useState, useRef } from "react";

import axios from 'axios';
import { removeToken, setToken } from "@src/auth/auth";
import { useNavigate } from "react-router-dom";

// below imports for icons are from my file 
import { Eye, EyeOff, ArrowBigLeft } from "lucide-react";
import { MdEmail } from "react-icons/md";

import useUserPermissions from "@src/components/hooks/useUserPermissions";


export default function LoginPage() {
    /* ------------ hooks ------------ */
    const { showToast } = useToast();
    const navigate = useNavigate();
    const { setUserPermissions } = useUserPermissions();

    /* ------------ state ------------ */
    const [grecaptchaReady, setGrecaptchaReady] = useState(false);
    const [token, setCaptchaToken] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [step, setStep] = useState<'email' | 'login' | 'register' | 'reset-email' | 'code' | 'new-password' | 'success'>('email');
    const [agreeToTerms, setAgreeToTerms] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    //reset password
    const [resetEmail, setResetEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');

    /* password rules (spaces excluded from length) */
    // const trimmedPwd = password.replace(/\s/g, '');
    const [hasUpperCase, setHasUpperCase] = useState(false);
    const [hasLowerCase, setHasLowerCase] = useState(false);
    const [hasNumber, setHasNumber] = useState(false);
    const [hasSpecialChar, setHasSpecialChar] = useState(false);
    const [isValidLength, setIsValidLength] = useState(false);
    const [isPasswordValid, setIsPasswordValid] = useState(false);
    // const [hasSpaces, setHasSpaces] = useState(false);

    // below are new variables created for the user registration page 
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [showPasswordErrors, setShowPasswordErrors] = useState(false);


    const inputClasses = "w-full h-[8vh] rounded-lg border border-gray-300 bg-white p-4 text-base text-zinc-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors duration-200";

    // For text links like "Change", "Forgot Password?"
    const linkTextClasses = "text-sm font-medium text-black hover:underline";

    // const [code, setCode] = useState(new Array(6).fill(''));
    // const inputRefs = useRef([]);

    const [isResending, setIsResending] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);

    // below one is for setting up new password and confirm new password
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false); // Close the dropdown if click is outside
            }
        }
        // Bind the event listener
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            // Unbind the event listener on clean-up
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);


    useEffect(() => {
        // This function runs when the `isDropdownOpen` state changes.

        if (isDropdownOpen) {

            document.body.style.overflow = 'hidden';
        } else {

            document.body.style.overflow = 'auto';
        }


        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isDropdownOpen]);



    /* ------------ effects ------------ */
    useEffect(() => {
        setHasUpperCase(/[A-Z]/.test(password));
        setHasLowerCase(/[a-z]/.test(password));
        setHasNumber(/[0-9]/.test(password));
        setHasSpecialChar(/[!@#$%^&*()\-_=+\[\]{}|;:'",.<>/?]/.test(password));
        setIsValidLength(password.length >= 8 && password.length <= 18);
        setIsPasswordValid(
            hasUpperCase &&
            hasLowerCase &&
            hasNumber &&
            hasSpecialChar &&
            (password.length >= 8 && password.length <= 18)
        );
    }, [password]);

    // useEffect to handle the countdown timer
    useEffect(() => {
        let timer;
        if (resendCooldown > 0) {
            timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
        }
        return () => clearTimeout(timer);
    }, [resendCooldown]);

    /* ------------ API calls ------------ */
    const handleEmailCheck = async () => {
        if (!email) {
            showToast("Email Required", "Enter a valid email address.", "error");
            return;
        }

        // added validation check for email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            showToast("Invalid Email Format", "Please enter a valid email address.", "error");
            return; // Stop the function if the format is invalid
        }

        setIsLoading(true);
        try {
            const { data } = await axios.post("https://api.xircles.in/merchant/check_validation/", { email });
            const message = data?.message;
            if (message === "Email already exist") {
                setStep("login");
                showToast("Welcome back!", "Please enter your password to continue.", "success");
            } else {
                setStep("register");
                if (!grecaptchaReady) {
                    console.error("reCAPTCHA not loaded yet, please wait.");
                }
                const token = await window.grecaptcha?.enterprise.execute(
                    "6Le2ouMrAAAAADZyUx2NIeGeE4Oulgd7GWzCizVd",
                    { action: "SIGNUP" }
                );
                setCaptchaToken(token)
                showToast("Create an account", "Please set up your account details.", "success");
            }
        } catch (err: any) {
            const msg = err?.response?.data?.message || "An error occurred";
            if (msg === "Email already exist") {
                setStep("login");
                showToast("Welcome back!", "Please enter your password to continue.", "success");
            } else {
                setStep("register");
                if (!grecaptchaReady) {
                    console.error("reCAPTCHA not loaded yet, please wait.");
                }
                const token = await window.grecaptcha?.enterprise.execute(
                    "6Le2ouMrAAAAADZyUx2NIeGeE4Oulgd7GWzCizVd",
                    { action: "SIGNUP" }
                );
                setCaptchaToken(token)
                showToast("Create an account", "Please set up your account details.", "success");
            }
        } finally {
            setIsLoading(false);
        }
    };

    // below function is for Enter key press
    const handleKeyPress = (event) => {
        // Check if the key pressed was 'Enter'
        if (event.key === 'Enter') {
            // Prevent the default form submission behavior if this input is inside a <form> tag
            event.preventDefault();
            handleEmailCheck();
        }
    };

    const handleLogin = async () => {
        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append("email", email);
            formData.append("password", password);
            const { data } = await axios.post("https://api.xircles.in/merchant/login/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            console.log("ddfsdfvsdvfd", data?.token)
             console.log("ddfsdfvsdvfd", data?.token?.access)
            setToken(JSON.stringify(data?.token), data?.app_name);
            const updatedPermission = {
                appName: "",
                multipleDomain: data?.outlet_list || [],
                apiKey: data?.outlet_list?.[0]?.api_key || "",
                web_url: data?.outlet_list?.[0]?.web_url || "",
                installedApps: Array.from(new Set(data?.installed_apps)),
                campaign: data?.status,
                currencySymbol: "₹",
                permissionList: data?.permission_list,
                outlet_list: data?.outlet_list,
                super_user: data?.super_user,
                is_super_user: data?.is_super_user,
                multi_user_key: data?.multi_user_key,
                logged_in_user: data?.logged_in_user,
            }
            setUserPermissions(updatedPermission);
            showToast("Login Successful", "Welcome back!", "success");
            navigate("/");
        } catch (err: any) {
            console.error(err);
            removeToken();
            showToast("Login Failed", err?.response?.data?.message || "Invalid credentials", "error");
        } finally {
            setIsLoading(false);
        }
    };

    const handleLoginOnEnter = (event) => {
        if (event.key === 'Enter') {

            event.preventDefault();
            handleLogin();
        }
    };

    const handleRegister = async () => {
        setShowPasswordErrors(true);
        console.log(isPasswordValid, agreeToTerms, "ghdv")
        if (!token) {
            showToast("reCAPTCHA Failed", "An error occurred. Please try again.", "error");
            return;
        }
        if (!isPasswordValid) {
            showToast("Password Invalid", "Please fulfill all password requirements.", "error");
            return;
        }
        if (phoneNumber.trim().length < 7) {
            showToast("Invalid Phone Number", "Please enter a valid phone number.", "error");
            return;
        }
        if (!agreeToTerms) {
            showToast("Terms & Privacy Policy", "Please agree to Terms & Privacy Policy to continue.", "error");
            return;
        }
        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append("email", email);
            formData.append("password", password);
            formData.append("confirm_password", password);
            formData.append("termsAndCondition", agreeToTerms.toString());
            formData.append("checkPassword", isPasswordValid.toString());
            formData.append("phone_code", selectedCountryCode.dial_code);
            formData.append("phone_no", phoneNumber);
            formData.append("checkShop", "");
            formData.append("checkEmail", isPasswordValid.toString());
            formData.append("website", "");
            formData.append("first_name", firstName);
            formData.append("last_name", lastName);
            formData.append('token', token);
            const { data } = await axios.post("https://api.xircles.in/merchant/signup/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });


            setToken(JSON.stringify(data?.token), data?.app_name);
            const updatedPermission = {
                appName: "",
                multipleDomain: data?.outlet_list || [],
                apiKey: data?.outlet_list?.[0]?.api_key || "",
                web_url: data?.outlet_list?.[0]?.web_url || "",
                installedApps: Array.from(new Set(data?.installed_apps)),
                campaign: data?.status,
                currencySymbol: "₹",
                permissionList: data?.permission_list,
                outlet_list: data?.outlet_list,
                super_user: data?.super_user,
                is_super_user: data?.is_super_user,
                multi_user_key: data?.multi_user_key,
                logged_in_user: data?.logged_in_user,
            }
            setUserPermissions(updatedPermission);
            showToast("Registration Successful", "Welcome aboard!", "success");
            navigate("/merchant/apps");
        } catch (error: any) {
            console.error(error);
            removeToken();
            showToast("Registration Failed", error?.response?.data?.message || "Something went wrong", "error");
        } finally {
            setIsLoading(false);
        }
    };

    const SuccessStep = () => (
        <div className="w-[75%] mx-auto text-center space-y-4">
            <h3 className="text-3xl font-bold text-white">Password Reset Complete</h3>
            <p className="text-gray-300">You can now log in with your new password.</p>
            <button
                onClick={() => {
                    setStep('email');
                    setEmail('');
                    setPassword('');
                }}
                className="w-full p-4 rounded-lg bg-zinc-900 text-white font-semibold"
            >
                Back to Login
            </button>
        </div>
    );



    useEffect(() => {
        if (!window.grecaptcha) {
            const script = document.createElement("script");
            script.src =
                "https://www.google.com/recaptcha/enterprise.js?render=6Le2ouMrAAAAADZyUx2NIeGeE4Oulgd7GWzCizVd";
            script.async = true;
            script.defer = true;
            script.onload = () => setGrecaptchaReady(true);
            document.body.appendChild(script);
        } else {
            setGrecaptchaReady(true);
        }
    }, []);

    /* ------------ render ------------ */
    return (
        <>
            <div className="w-full min-h-auto md:h-[100vh] bg-gray-200 flex items-start justify-center p-4">
                <div className="w-[90vw] h-auto md:h-[90vh] flex flex-col lg:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden">
                    {/* Left card */}
                    <div className="w-full p-8 md:p-10 flex flex-col justify-center">
                        <div className="w-full mx-auto">
                            <div className="mb-4 text-center">
                                <h2 className="text-3xl lg:text-5xl text-center font-extrabold uppercase text-zinc-900 font-intertight">
                                    {step === "email" && "Welcome"}
                                    {step === "login" && "Welcome Back"}
                                    {step === "register" && "Create Account"}
                                    {step.includes('reset') && "Reset Password"}
                                    {step === 'code' && "Verification"}
                                    {step === 'new-password' && "New Password"}
                                    {step === 'success' && "All Set!"}
                                </h2>
                                <p className="text-lg text-gray-600 text-center leading-relaxed font-intertight mb-6">
                                    {step === "email" && "Enter your email to get started."}
                                    {step === "login" && "Sign in with your password to access your account."}
                                    {step === "register" && "Create a new account to join."}
                                </p>
                            </div>

                            {/* --- Render correct step based on state --- */}

                            {step === "email" && (
                                <div className="w-full mx-auto space-y-6">


                                    <div className="h-[8vh] flex items-center border border-zinc-300 rounded-lg overflow-hidden bg-white">
                                        <div className="flex items-center px-4 border-r border-zinc-300">
                                            <MdEmail size={30} className="text-zinc-500" />
                                        </div>
                                        {/* below is vertical line */}
                                        {/* <div className="h-[60%] w-px bg-zinc-300"></div> */}
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            onKeyDown={handleKeyPress}
                                            placeholder="Email"
                                            className="flex-1 px-4 outline-none text-zinc-900 h-full"
                                        />
                                    </div>

                                    <button onClick={handleEmailCheck} disabled={isLoading} className="w-full p-6 h-[8vh] rounded-lg bg-zinc-900 text-white font-semibold text-base cursor-pointer flex items-center justify-center hover:bg-zinc-700 disabled:opacity-50">{isLoading ? "Checking…" : "Continue"}</button>
                                  
                            
                                </div>
                            )}

                            {step === "login" && (
                                <div className="w-full mx-auto space-y-6">


                                    <div><label className="uppercase font-semibold text-lg text-gray-600 mb-2 block">Enter Password</label><div className="relative"><input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={handleLoginOnEnter} placeholder="Enter your password" className={inputClasses} /><button onClick={() => setShowPassword((p) => !p)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button></div></div>
                                    <button onClick={handleLogin} disabled={isLoading} className="w-full p-6 rounded-lg bg-zinc-900 text-white font-semibold text-base cursor-pointer hover:bg-zinc-700 disabled:opacity-50">{isLoading ? "Logging in…" : "Sign In With Password"}</button>
                                    <div className="flex items-center justify-between">
                                        <button onClick={() => setStep("email")} className={`${linkTextClasses} flex items-center gap-1`}>
                                            <ArrowBigLeft size={25} />
                                            <span>Back</span>
                                        </button>

                                    </div>
                                </div>
                            )}

                            {step === "register" && (
                                <div className="w-full mx-auto space-y-4">

                                    <div className="flex items-center justify-between">
                                        <button onClick={() => setStep("email")} className={`${linkTextClasses} flex items-center gap-1`}>
                                            <ArrowBigLeft size={25} />
                                            <span>Back</span>
                                        </button>
                                    </div>

                                    {/* First & Last Name side by side */}
                                    <div className="flex flex-col md:flex-row gap-4">
                                        <div className="w-full md:w-1/2">
                                            <input
                                                type="text"
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                                placeholder="First name"
                                                className={inputClasses}
                                            />
                                        </div>
                                        <div className="w-full md:w-1/2">

                                            <input
                                                type="text"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                placeholder="Last name"
                                                className={inputClasses}
                                            />
                                        </div>
                                    </div>

                                    {/* Contact Number input */}
                            


                                    <div>

                                        <div className="relative"><input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className={inputClasses} /><button onClick={() => setShowPassword((p) => !p)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
                                        </div>
                                    </div>


                                    <div className="space-y-2">


                                        {showPasswordErrors && !isPasswordValid && (
                                            <ul className="mt-2 space-y-1 text-sm text-red-500">
                                                {!hasUpperCase && <li>• Add an uppercase letter</li>}
                                                {!hasLowerCase && <li>• Add a lowercase letter</li>}
                                                {!hasNumber && <li>• Add a number</li>}
                                                {!hasSpecialChar && <li>• Add a special character</li>}
                                                {!isValidLength && <li>• Use 8–18 characters</li>}
                                            </ul>
                                        )}
                                    </div>
                                    <label className="flex items-start gap-3 text-xs md:text-sm text-gray-600 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={agreeToTerms}
                                            onChange={(e) => setAgreeToTerms(e.target.checked)}
                                            className="w-4 h-4 rounded flex-shrink-0 mt-[1px]"
                                        />
                                        <span>
                                            By signing up, I agree to the <a href="https://axentraos.com/terms-of-use" className="underline">Terms</a> and <a href="https://axentraos.com/privacy-policy" className="underline">Privacy Policy</a>.
                                        </span>
                                    </label>
                                    <button
                                        onClick={handleRegister}
                                        disabled={isLoading || !agreeToTerms}
                                        className="w-full p-4 rounded-lg flex items-center justify-center bg-zinc-900 text-white font-semibold text-base cursor-pointer hover:bg-zinc-700 disabled:opacity-50"
                                    >
                                        {isLoading ? "Creating Account…" : "Create Account"}
                                    </button>




                                    {/* <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"><input type="checkbox" checked={agreeToTerms} onChange={(e) => setAgreeToTerms(e.target.checked)} className="w-4 h-4 rounded" />By signing up, I agree to the <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.</label> */}
                                </div>
                            )}

                            {/* {step === 'reset-email' && <ResetEmailStep />} */}
                            {step === 'reset-email' && (

                                <div className="w-full mx-auto space-y-4">
                                    <h3 className="text-3xl font-bold text-gray-600">Reset Your Password</h3>
                                    <p className="text-lg text-gray-600 text-left leading-relaxed font-intertight mb-4">Enter your email and we’ll send you a code.</p>
                                    <input
                                        type="email"
                                        value={resetEmail}
                                        onChange={(e) => setResetEmail(e.target.value)}
                                        // onKeyDown={handleResetPasswordOnEnter}
                                        placeholder="your@email.com"
                                        className={inputClasses} />

                                    <button
                                        // onClick={handleResetPassword}
                                        disabled={isLoading}
                                        className="w-full h-[8vh] p-4 rounded-lg bg-zinc-900 text-white font-semibold text-base cursor-pointer hover:bg-zinc-700 disabled:opacity-50">
                                        {isLoading ? "Checking..." : "Send Reset Code"}

                                    </button>
                                    <button onClick={() => setStep("email")} className={`${linkTextClasses} flex items-center gap-1`}>
                                        <ArrowBigLeft size={25} />
                                        <span>Back</span>
                                    </button>
                                </div>


                            )}
                            {/* {step === 'code' && <CodeStep />} */}
                            {/* {step === 'new-password' && <NewPasswordStep />} */}

                            {step === 'new-password' && (
                                <div className="w-full mx-auto space-y-4">
                                    <h3 className="text-3xl font-bold text-gray-600">Create New Password</h3>


                                    <div className="relative">
                                        <input
                                            type={showNewPassword ? "text" : "password"}
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            // onKeyDown={handleEnterPress}
                                            placeholder="New password"
                                            className={inputClasses}
                                        />
                                        <button
                                            onClick={() => setShowNewPassword((p) => !p)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600"
                                        >
                                            {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>


                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={confirmNewPassword}
                                            onChange={(e) => setConfirmNewPassword(e.target.value)}
                                            // onKeyDown={handleEnterPress}
                                            placeholder="Confirm new password"
                                            className={inputClasses}
                                        />
                                        <button
                                            onClick={() => setShowConfirmPassword((p) => !p)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600"
                                        >
                                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>



                                    <button
                                        // onClick={handlePasswordReset}
                                        disabled={isLoading}
                                        className="w-full h-[8vh] p-4 rounded-lg bg-zinc-900 text-white font-semibold text-base cursor-pointer hover:bg-zinc-700 disabled:opacity-50"
                                    >
                                        {isLoading ? "Resetting..." : "Reset Password"}
                                    </button>
                                </div>
                            )}

                            {step === 'success' && <SuccessStep />}
                        </div>
                    </div>



                </div>
            </div>

        </>
    );
}