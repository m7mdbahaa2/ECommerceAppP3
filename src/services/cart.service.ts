"use server";
import { getUserToken } from "@/lib/server.utils";
import { log } from "console";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getUserCart() {
  try {
    const token = await getUserToken();
    const res = await fetch(`${process.env.API_Base_URL}/api/v1/cart}`, {
      headers: {
        token: token as string,
      },
    });
    const data = await res.json();
    console.log(data);

    if (!res.ok) {
      throw new Error(data.message || "Failed to fetch cart");
    }

    if (!res.ok) {
      throw new Error(data.message || "Failed to fetch cart");
    }
    return data;
  } catch (error) {
    console.log(error);
  }
}
export async function removeUserCart() {
  try {
    const token = await getUserToken();
    const res = await fetch(`${process.env.API_Base_URL}/api/v1/cart`, {
      method: "DELETE",
      headers: {
        token: token as string,
      },
    });
    const data = await res.json();
    console.log(data);

    if (!res.ok) {
      throw new Error(data.message || "Failed to fetch cart");
    }

    if (!res.ok) {
      throw new Error(data.message || "Failed to fetch cart");
    }
    return data;
  } catch (error) {
    console.log(error);
  }
}
