// // checkLogin.js
// import Cookies from "js-cookie";
// import CryptoJS from "crypto-js";
// import { jwt_secret_key, mainbaseURL, mainDomain } from "./jwtService";
// import axios from "axios";
// const CheckLogin = async () => {
//     const params = new URLSearchParams(window.location.search);
//     // const xut = decodeURIComponent(params.get("xut") || "");
//     const rawXut = params.get("xut") || "";
//     const xut = decodeURIComponent(rawXut);

//     if (!xut) {
//         window.location.href = `${mainDomain}/merchant/apps/`;
//         return;
//     };
//     if (sessionStorage.getItem("isLoad")) {
//         return;
//     }
//     sessionStorage.setItem("isLoad", "true");
//     const bytes = CryptoJS.AES.decrypt(xut, jwt_secret_key);
//     const decryptedToken = bytes.toString(CryptoJS.enc.Utf8);
//     console.log("bytes", bytes);
//     console.log("decryptedToken", decryptedToken);

//     let xircls_user_token;
//     try {
//         Cookies.set("xircls_user_token", decryptedToken, {
//             path: "/",
//             sameSite: "None",
//             secure: true
//         });
//         xircls_user_token = JSON.parse(decryptedToken);
//         console.log("xircls_user_token", xircls_user_token);
//     } catch (error) {
//         console.error("Error parsing xut token:", error);
//         window.location.href = `${mainDomain}/merchant/apps/`;
//     }
//     try {


//         axios.defaults.headers.common["Authorization"] = `Bearer ${xircls_user_token?.access}`;
//         axios.defaults.timeout = 10000;

//     const response = await axios.get(`${mainbaseURL}/merchant/get_user_data/`); // Replace with your API endpoint

//         const updatedPermission = {
//             appName: "",
//             multipleDomain: response?.data?.outlet_list,
//             apiKey: response?.data?.outlet_list?.[0]?.api_key,
//             web_url: response?.data?.outlet_list?.[0]?.web_url,
//             installedApps: response?.data?.installed_apps,
//             campaign: response?.data?.status,
//             permissionList: response?.data?.permission_list,
//             super_user: response?.data?.super_user,
//             is_super_user: response?.data?.is_super_user,
//             multi_user_key: response?.data?.multi_user_key,
//             logged_in_user: response?.data?.logged_in_user,
//             user_settings: response?.data?.user_settings
//         }
//         localStorage.setItem("userPermission", JSON.stringify(updatedPermission || {}));
//         // window.location.replace('/');
//         // setTimeout(() => {
//         // }, 10000);
//         window.location.replace('/');
//     } catch (err) {
//         Cookies.remove('xircls_user_token');
//         localStorage.removeItem('userPermission');
//         sessionStorage.removeItem('userPermission');
//         window.location.href = `${mainDomain}/merchant/apps/`;

//         // Clear the 'xircls_user_token' cookie using js-cookie
//         console.error("Error api call:", err);
//     }
// };

// export default CheckLogin;



import { useEffect } from 'react'

// ** Other Imports
import Cookies from "js-cookie"
import CryptoJS from "crypto-js"
import { jwt_secret_key, mainbaseURL, mainDomain } from "./jwtService"
import axios from "axios"

// --- Top-level definitions for efficiency ---
// Create URLSearchParams once when the module is loaded.
const params = new URLSearchParams(window.location.search)

// --- React Component ---
const CheckLogin = () => {

    useEffect(() => {
        const performCheck = async () => {
            // 1. Extract and validate the 'xut' token from the URL
            const rawXut = params.get("xut") || ""
            const xut = decodeURIComponent(rawXut)
            
            if (!xut) {
                console.log("'xut' is missing. Redirecting to merchant apps page.")
                window.location.href = `${mainDomain}/merchant/apps/`
                return // Stop execution
            }

            // 2. Prevent re-execution within the same session using a session lock
            if (sessionStorage.getItem("isLoad")) {
                console.log("'isLoad' found in sessionStorage. Aborting check.")
                return // Stop execution
            }
            sessionStorage.setItem("isLoad", "true")

            // 3. Decrypt the token with robust error handling
            let decryptedToken
            try {
                const bytes = CryptoJS.AES.decrypt(xut, jwt_secret_key)
                decryptedToken = bytes.toString(CryptoJS.enc.Utf8)

                if (!decryptedToken) {
                    // This handles cases where decryption succeeds but results in an empty string
                    throw new Error("Decryption resulted in an empty token.")
                }

            } catch (error) {
                console.error("An error occurred during token decryption:", error)
                sessionStorage.removeItem('isLoad') // Clean up the lock
                window.location.href = `${mainDomain}/merchant/apps/`
                return // Stop execution
            }

            // 4. Perform main logic: API call, data storage, and redirection
            try {
                // Set the user token as a cookie
                Cookies.set("xircls_user_token", decryptedToken, {
                    path: "/",
                    sameSite: "None",
                    secure: true
                })
                
                // Parse the decrypted token to get the access key
                const xircls_user_token = JSON.parse(decryptedToken)
                const token = xircls_user_token?.access
                
                // Make an API call to fetch user data
                const response = await axios.get(`${mainbaseURL}/merchant/get_user_data/`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    timeout: 10000 // Set timeout per request
                })

                // Construct the user permission object from the API response
                const updatedPermission = {
                    appName: "", // You can populate this from URL params if needed
                    multipleDomain: response?.data?.outlet_list,
                    apiKey: response?.data?.outlet_list?.[0]?.api_key,
                    web_url: response?.data?.outlet_list?.[0]?.web_url,
                    installedApps: response?.data?.installed_apps,
                    campaign: response?.data?.status,
                    permissionList: response?.data?.permission_list,
                    super_user: response?.data?.super_user,
                    is_super_user: response?.data?.is_super_user,
                    multi_user_key: response?.data?.multi_user_key,
                    logged_in_user: response?.data?.logged_in_user,
                    user_settings: response?.data?.user_settings
                }
                
                // Store permissions in localStorage for the app to use
                localStorage.setItem("userPermission", JSON.stringify(updatedPermission || {}))
                
                // On success, redirect the user to the main dashboard
                window.location.replace('/')

            } catch (err) {
                console.error("An error occurred during API call or data processing:", err)
                // If anything fails, perform a full cleanup
                Cookies.remove('xircls_user_token')
                localStorage.removeItem('userPermission')
                sessionStorage.removeItem('isLoad') // Ensure the lock is always removed on error
                window.location.href = `${mainDomain}/merchant/apps/`
            }
        }

        performCheck()
    }, []) // Empty dependency array ensures this runs only once after component mount

    // This component renders nothing, its only purpose is to run the logic
    return null 
}

export default CheckLogin