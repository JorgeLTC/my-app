"use client";

import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";

export default function Navbar() {
  const { isSignedIn } = useUser();

  return (
    <nav className="flex items-center justify-between border-b p-4">
      <Link
        href="/"
        className="text-xl font-bold"
      >
        My App
      </Link>

      <div className="flex items-center gap-4">
        {isSignedIn && (
          <Link href="/dashboard">
            Dashboard
          </Link>
        )}

        <UserButton />
      </div>
    </nav>
  );
}