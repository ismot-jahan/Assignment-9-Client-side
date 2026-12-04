import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  // URL of the Better Auth server (Express)
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  plugins: [
    jwtClient(), // so we get a JWT for Express via authClient.token()
    inferAdditionalFields({
      user: {
        // Optional at signup — the server fills in defaults (role = "customer").
        role: { type: "string", required: false },
        phone: { type: "string", required: false },
        address: { type: "string", required: false },
      },
    }),
  ],
});