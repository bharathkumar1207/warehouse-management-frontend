import axiosInstance from "../axiosInstance";
import type { LoginFormProps } from "../../pages/login/models";
import Cookies from "js-cookie"; 

export async function adminLoginAPI({data}:{data: LoginFormProps}): Promise<boolean> {
    try {
        const response = await axiosInstance.post("/admin-login", data);

        const token = response.data.token;

        if (token) {
            Cookies.set("token", token, {
                expires: 1/24, // days
                secure: true, // only over HTTPS
                sameSite: "Strict"
            });
            return true
        }
        return false
    } catch (error) {
        console.error(error)
        return false
    }
}

export async function userLoginAPI({data}:{data: LoginFormProps}): Promise<boolean> {
    try {
        const response = await axiosInstance.post("/user-login", data);

        const token = response.data.token;

        if (token) {
            Cookies.set("token", token, {
                expires: 1/24, // days
                secure: true, // only over HTTPS
                sameSite: "Strict"
            });
            return true
        }
        return false
    } catch (error) {
        console.error(error)
        return false
    }
}