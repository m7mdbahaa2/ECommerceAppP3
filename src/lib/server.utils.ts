"use server"
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getUserToken() {
            const encodedToken = (await cookies()).get("token")?.value;
// hat esm el token mn el cookies lma tzbt el login page

const decodeToken=decode({
    token:encodedToken,
    secret:process.env.AUTH_SECRET!
})

return decodeToken!.token as string;
}