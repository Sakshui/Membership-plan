/* eslint-disable @typescript-eslint/no-unused-vars */
import axios, { AxiosError, AxiosHeaders, type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from "axios"
import { getToken, removeToken, setToken } from "./auth"
import { jwtDecode } from "jwt-decode"
import toast from "react-hot-toast"

const SuperLeadzBaseURL = "https://apps.xircls.com"
// live
export const mainDomain = "https://axentraos.com"
// export const thisDomain = "https://mailapp.xircls.com"
// export const baseURL = "https://api.mailapp.xircls.us"

// Demo
// export const mainDomain = "https://demo.xircls.co.in"
export const thisDomain = "https://customeraccounts.xircls.com"
export const baseURL = "https://omc.axentraos.co.in"
export const mainbaseURL = "https://api.xircls.us"

export const reviewDomain = "https://reviews.axentraos.co.in"

export const jwt_secret_key = "x243rfsi234rwrcasdasdl4dfg3rcdfbasdsfslafdasfdssoilhjmdfvdsv"


export const awsMediaURL = "https://xircls-frontend.s3.eu-north-1.amazonaws.com"
export const configUrl = {
   


}

const replaceUrl = () => {
    window.location.href = `${mainDomain}/merchant/login/`;

}
// const updateBaseURL = (newBaseURL) => {
//     axiosInstance.defaults.baseURL = newBaseURL
// }
const axiosInstance = axios.create({ baseURL })

let isRefreshing = false
let refreshTokenPromise: Promise<any> | null = null

axiosInstance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        const tokenString = getToken()

        const token = tokenString ? JSON.parse(tokenString) : null

        const whatsappUserPermissionString = localStorage.getItem('whatsappUserPermission')
        const userPermissionString = localStorage.getItem('userPermission')

        const WhatsappUserPermission = whatsappUserPermissionString ? JSON.parse(whatsappUserPermissionString) : null
        const userPermission = userPermissionString ? JSON.parse(userPermissionString) : null

        if (token && userPermission?.apiKey) {
            const currentUser = userPermission?.multipleDomain?.filter((cur: any) => cur?.api_key === userPermission.apiKey)
            const accessToken = token.access
            const decodedAccessToken: any = jwtDecode(accessToken)
            const currentTime = Math.floor(Date.now() / 1000)

            if (decodedAccessToken.exp < currentTime) {
                if (!isRefreshing) {
                    removeToken()
                    toast.error('Session expired. Please login')
                    replaceUrl()
                    return Promise.reject('Token expired')
                }

                const newAccessToken = await refreshTokenPromise
                isRefreshing = false
                refreshTokenPromise = null
                if (newAccessToken) {
                    if (!config.headers || typeof config.headers.set !== 'function') {
                        config.headers = new AxiosHeaders()
                    }

                    config.headers.set('Authorization', `Bearer ${newAccessToken.data.access}`)
                    // config.headers.set('Authorization', `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzQ0NDY2MTAwLCJpYXQiOjE3NDQzNzk3MDAsImp0aSI6IjcxNTI2NDliNjBkZDRkNDQ5YWExODVhM2RiYzQzNjRjIiwidXNlcl9pZCI6Mn0.kQNVgx3KAh1P4f1PHCqlWNfEZkMfzdcKCOev2GQY2ro`)

                    config.headers.set('Api-Key', userPermission.apiKey)
                    // config.headers.set('Time-Zone', Intl.DateTimeFormat().resolvedOptions().timeZone)
                    config.headers.set('Super-User', userPermission.super_user)
                    config.headers.set('Multi-User-Key', userPermission.multi_user_key)
                    config.headers.set('Outlet', currentUser[0]?.id)
                    config.headers.set('User-Role', userPermission?.logged_in_user?.user_role)

                    if (WhatsappUserPermission?.projectApiKey) {
                        config.headers.set('Whatsapp-Project-Key', WhatsappUserPermission.projectApiKey)
                    }

                    const newToken = JSON.stringify({ access: newAccessToken.data.access, refresh: token.refresh })
                    setToken(newToken)
                } else {

                    removeToken()
                    toast.error('Session expired. Please login')
                    replaceUrl()
                    return Promise.reject('Refresh token failed')
                }
            } else {
                if (!config.headers || typeof config.headers.set !== 'function') {
                    config.headers = new AxiosHeaders()
                }
                config.headers.set('Authorization', `Bearer ${accessToken}`)
                // config.headers.set('Authorization', `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzQ0NDY2MTAwLCJpYXQiOjE3NDQzNzk3MDAsImp0aSI6IjcxNTI2NDliNjBkZDRkNDQ5YWExODVhM2RiYzQzNjRjIiwidXNlcl9pZCI6Mn0.kQNVgx3KAh1P4f1PHCqlWNfEZkMfzdcKCOev2GQY2ro`)
                config.headers.set('Api-Key', userPermission.apiKey)
                // config.headers.set('Time-Zone', Intl.DateTimeFormat().resolvedOptions().timeZone)
                config.headers.set('Super-User', userPermission.super_user)
                config.headers.set('Multi-User-Key', userPermission.multi_user_key)
                config.headers.set('Outlet', currentUser[0]?.id)
                config.headers.set('User-Role', userPermission?.logged_in_user?.user_role)

                if (WhatsappUserPermission?.projectApiKey) {
                    config.headers.set('Whatsapp-Project-Key', WhatsappUserPermission.projectApiKey)
                }
            }
        }

        return config
    },
    (error) => Promise.reject(error)
)


axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
        if (error.response && error.response.status === 401) {
            removeToken()
            toast.error('Session expired. Please login')
            replaceUrl()
        }
        return Promise.reject(error)
    }
)

export const postReq = (
    path: keyof typeof configUrl | 'export' | 'login' | 'signup', // Ensuring `path` is a key of `configUrl`
    data: unknown,
    customBaseURL: string = baseURL,
    config?: AxiosRequestConfig,
    exportURL?: string
) => {
    axiosInstance.defaults.baseURL = customBaseURL
    const time = new Date().getTime()

    if (path === 'login' || path === 'signup') {
        return axios.post(`${baseURL}${configUrl[path]}?time=${time}`, data)
    } else if (path === 'export') {
        return axiosInstance.post(`${exportURL}`, data)
    } else {
        return axiosInstance.post(`${configUrl[path]}?time=${time}`, data, config ?? undefined)
    }
}


export const putReq = (
    path: keyof typeof configUrl | 'login' | 'signup',
    data: unknown,
    customBaseURL: string = baseURL,
    config?: AxiosRequestConfig
) => {
    axiosInstance.defaults.baseURL = customBaseURL
    const time = new Date().getTime()

    if (path === 'login' || path === 'signup') {
        return axios.put(`${baseURL}${configUrl[path]}?time=${time}`, data)
    } else {
        return axiosInstance.put(`${configUrl[path]}?time=${time}`, data, config ?? undefined)
    }
}


export const patchReq = (
    path: keyof typeof configUrl | 'login' | 'signup',
    data: unknown,
    customBaseURL: string = baseURL,
    config?: AxiosRequestConfig
) => {
    axiosInstance.defaults.baseURL = customBaseURL
    const time = new Date().getTime()

    if (path === 'login' || path === 'signup') {
        return axios.patch(`${baseURL}${configUrl[path]}?time=${time}`, data)
    } else {
        return axiosInstance.patch(`${configUrl[path]}?time=${time}`, data, config ?? undefined)
    }
}



export const getReq = (
    path: keyof typeof configUrl,
    slug?: string,
    customBaseURL: string = baseURL
) => {
    axiosInstance.defaults.baseURL = customBaseURL
    const time = new Date().getTime()
    return slug
        ? axiosInstance.get(`${configUrl[path]}${slug}&time=${time}`)
        : axiosInstance.get(`${configUrl[path]}?time=${time}`)
}

// export const deleteReq = (
//     path: keyof typeof configUrl,
//     data: any,
//     customBaseURL: string = baseURL
//   ) => {
//     axiosInstance.defaults.baseURL = customBaseURL;
//     return axiosInstance.delete(configUrl[path], {
//       data: data, // send payload as body
//     });
//   };


export const deleteReq = (
    path: keyof typeof configUrl,
    slug: string,
    customBaseURL: string = baseURL
) => {
    axiosInstance.defaults.baseURL = customBaseURL
    return axiosInstance.delete(`${configUrl[path]}${slug}`)
}
// Without JWT
export const custPostReq = (path: keyof typeof configUrl, data: unknown) => {
    return axios.post(`${SuperLeadzBaseURL}${configUrl[path]}`, data)
}

export const custGetReq = (path: keyof typeof configUrl, slug?: string) => {
    const time = new Date().getTime()
    return slug
        ? axios.get(`${SuperLeadzBaseURL}${configUrl[path]}${slug}&time=${time}`)
        : axios.get(`${SuperLeadzBaseURL}${configUrl[path]}?time=${time}`)
}


export const CustDeleteReq = (path: keyof typeof configUrl, slug: string) => {
    return axios.delete(`${SuperLeadzBaseURL}${configUrl[path]}${slug}`)
}
