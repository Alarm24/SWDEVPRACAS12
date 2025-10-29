"use client";
import Link from "next/link";
import Image from "next/image";
import styles from "./topmenu.module.css";
import TopMenuItem from "./TopMenuItem";
import { useSession, signOut } from "next-auth/react";

export default function TopMenu() {
  const { data: session } = useSession();
  return (
    <div className="fixed top-0 left-0 right-0 z-30 flex h-[50px] items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm">
      {/* === LEFT: Sign In / Out === */}
      <div className="flex items-center gap-3">
        {session?.user ? (
          <>
            <span className="text-sm text-gray-600 hidden sm:block">
              Hi, {session.user.name ?? "User"}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-md border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50"
            >
              Sign Out
            </button>
          </>
        ) : (
          <Link
            href="/signin"
            className="rounded-md bg-indigo-600 px-3 py-1 text-sm text-white hover:bg-indigo-700"
          >
            Sign In
          </Link>
        )}
        <TopMenuItem title="My booking" pageRef="/mybooking" />
      </div>

      {/* === RIGHT: Logo + Booking === */}

      <div className="flex items-center gap-x-8  h-[50px]">
        <TopMenuItem title="booking" pageRef="/booking" />

        <Image
          src={"/img/logo.png"}
          className={styles.logoimg}
          alt="logo"
          width={0}
          height={0}
          sizes="100vh"
        />
      </div>
    </div>
  );
}
