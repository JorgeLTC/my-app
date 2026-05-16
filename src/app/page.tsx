"use client";

import {
  SignInButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";

export default function Home() {
  const { isSignedIn, user } = useUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      {!isSignedIn ? (
        <SignInButton />
      ) : (
        <>
          <h1 className="text-2xl font-bold">
            Welcome {user.firstName}
          </h1>

          <UserButton />
        </>
      )}
    </main>
  );
}