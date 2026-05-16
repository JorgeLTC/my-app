"use client";

import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";

export default function Home() {
  const { isSignedIn, user } = useUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      {!isSignedIn ? (
        <>
          <h1 className="text-4xl font-bold">
            Welcome
          </h1>

          <div className="flex gap-4">
            <Link
              href="/sign-in"
              className="rounded bg-blue-600 px-4 py-2 text-white"
            >
              Sign In
            </Link>

            <Link
              href="/sign-up"
              className="rounded border px-4 py-2"
            >
              Sign Up
            </Link>
          </div>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold">
            Welcome {user.firstName}
          </h1>

          <UserButton />
        </>
      )}
    </main>
  );
}