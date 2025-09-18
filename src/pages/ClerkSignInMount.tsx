import React from "react";
import { SignIn } from "@clerk/clerk-react";

export default function ClerkSignInMount() {
  // Clerk's SignIn component will show the full sign-in/sign-up flow including configured social providers
  // This is the recommended and secure way to surface Clerk-managed social logins.
  return (
    <div className="mx-auto max-w-md">
      <SignIn routing="path" path="/sign-in" />
    </div>
  );
}
