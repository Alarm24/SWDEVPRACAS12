import CardPanel from "@/components/CardPanel";
import VenueCatalog from "@/components/VenueCatalog";
import getVenues from "@/libs/getVenues";
import { LinearProgress } from "@mui/material";
import { Suspense } from "react";

export default async function Venue() {
  const venue = await getVenues();
  return (
    <main className="text-center p-5">
      <h1 className="text-xl font-medium">Select your venue place</h1>
      <Suspense
        fallback={
          <p>
            Loading...
            <LinearProgress />
          </p>
        }
      >
        <VenueCatalog venuesJson={venue} />
      </Suspense>
      <hr className="my-10" />
      {/* <h1>Client-Side-Panel</h1>
      <CardPanel /> */}
    </main>
  );
}
