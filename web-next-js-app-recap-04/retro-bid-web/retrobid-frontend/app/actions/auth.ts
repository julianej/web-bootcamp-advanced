
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = process.env.RETROBID_API_URL;

export type AuthState = {
  error?: string;
};


export async function register(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  // Validate before sending anything to RetroBid.
  if (!username || !password) {
    return { error: "Please enter a username and password." };
  }

  if (password.length < 15) {
    return {
      error: "Password must contain at least 15 characters.",
    };
  }

  if (!API_URL) {
    return { error: "API URL is not configured." };
  }

  try {
    // 1. Create the account.
    const registerResponse = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
      cache: "no-store",
    });

    if (registerResponse.status === 409) {
      return { error: "This username is already taken." };
    }

    if (!registerResponse.ok) {
      const errorData = await registerResponse.json().catch(() => ({}));

      console.error("Registration failed:", {
        status: registerResponse.status,
        error: errorData,
      });

      return {
        error: Array.isArray(errorData.message)
          ? errorData.message.join(", ")
          : errorData.message || "Could not create your account.",
      };
    }

    // 2. Sign in immediately after successful registration.
    const loginResponse = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
      cache: "no-store",
    });

    if (!loginResponse.ok) {
      return {
        error: "Account created, but automatic sign in failed. Please log in.",
      };
    }

    const data = await loginResponse.json();
    const token = data.accessToken;

    if (!token || typeof token !== "string") {
      return {
        error: "The API did not return a valid authentication token.",
      };
    }

    // 3. Store the token in an httpOnly cookie.
    const cookieStore = await cookies();

    cookieStore.set("retrobid_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return {
      error: "Unable to connect to RetroBid. Please try again.",
    };
  }

  // 4. Redirect after successful registration and login.
  redirect("/");
}



export async function login(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return { error: "Please enter your username and password." };
  }

  if (!API_URL) {
    return { error: "API URL is not configured." };
    }
    console.log(API_URL)

  try {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
      cache: "no-store",
    });

    console.log(response.status)

    if (response.status === 401 || response.status === 404) {
      return { error: "Invalid username or password." };
    }

    if (!response.ok) {
      return { error: "Unable to sign in. Please try again." };
    }

    const data = await response.json();
    const token = data.accessToken;

    if (!token || typeof token !== "string") {
      return { error: "Invalid authentication response from RetroBid." };
    }

    const cookieStore = await cookies();

    cookieStore.set("retrobid_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });

  } catch {
    return { error: "Unable to connect to RetroBid." };
  }

  redirect("/");
}


export async function logout(): Promise<void> {
  const cookieStore = await cookies();

  // Remove the JWT authentication cookie
  cookieStore.delete("retrobid_token");

  // Redirect after successful logout
  redirect("/login");
}