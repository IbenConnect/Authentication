import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App";
import "./tailwind.css";

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string
if (!clerkPubKey) {
  throw new Error('Missing Publishable Key')
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ClerkProvider
      publishableKey={clerkPubKey}
      options={
        {
          // Optional options (e.g., navigate after sign-in handled by react-router)
        }
      }
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ClerkProvider>
  </React.StrictMode>
);
