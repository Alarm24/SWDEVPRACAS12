"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./banner.module.css";
import Image from "next/image";

import { useSession } from "next-auth/react";

export default function Banner() {
  const router = useRouter();
  const { data: session } = useSession();
  const cover = [
    "/img/cover.jpg",
    "/img/cover2.jpg",
    "/img/cover3.jpg",
    "/img/cover4.jpg",
  ];
  const [index, setIndex] = useState(0);

  return (
    <div
      className={styles.banner}
      onClick={() => {
        setIndex((prev) => (prev + 1) % cover.length);
      }}
    >
      <Image
        src={cover[index]}
        alt="cover"
        fill={true}
        priority
        style={{ objectFit: "cover" }}
      />
      {session?.user &&
        (() => {
          console.log("session user:", session.user);
          return (
            <div className="absolute right-4 top-4 rounded-full bg-black/60 px-4 py-1 text-sm text-white backdrop-blur">
              Welcome {session.user.name}
            </div>
          );
        })()}

      <div className={styles.bannerText}>
        <h1 className="text-5xl font-medium">
          where every event finds its venue
        </h1>
        <h3 className="text-xl font-serif">
          Finding the perfect venue has never been easier. Whether it's a
          wedding, corporate event, or private party, we connect people to the
          perfect place.
        </h3>
      </div>
      <button
        className="bg-white text-cyan-600 border border-cyan-600 font-semibold py-2 px-2 m-2 rounded z-30 absolute bottom-0 right-0 hover:text-white hover:bg-cyan-600 hover:border-transparent"
        onClick={(e) => {
          e.stopPropagation();
          router.push("/venue");
        }}
      >
        Select your venue place
      </button>
    </div>
  );
}
