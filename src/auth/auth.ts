import { jwtDecode } from "jwt-decode"
import Cookies from 'js-cookie'

export const TOKEN_KEY = 'xircls_user_token'

export const getToken = (): string | undefined => {
    return Cookies.get(TOKEN_KEY)
}

export const getUserPermission = (): string | null => {
    return localStorage.getItem('userPermission')
}

export const setToken = (token: string, app?: string): void => {
    Cookies.set(TOKEN_KEY, token, { expires: 2, path: '/' })
    if (app) {
        localStorage.setItem('app_name', app)
    }
}

export const removeToken = (): void => {
    Cookies.remove(TOKEN_KEY)
    localStorage.removeItem("userPermission")
    localStorage.removeItem("whatsappUserPermission")
    sessionStorage.removeItem('isLoad');

}

export const decodeToken = (): Record<string, any> | null => {
    const token = getToken()
    if (token) {
        const decodedToken: Record<string, any> = jwtDecode(token)
        return decodedToken
    }
    return null
}

export const appName = (): string => {
    return "infiniti"
}
