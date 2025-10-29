"use client";
import Card from "./Card";
import Link from "next/link";

interface VenueItem {
  _id: string;
  name: string;
  address: string;
  district: string;
  province: string;
  postalcode: string;
  tel: string;
  picture: string;
  dailyrate: number;
  __v: number;
  id: string;
}

interface VenueJson {
  success: boolean;
  count: number;
  pagination: Object;
  data: VenueItem[];
}

export default async function VenueCatalog({
  venuesJson,
}: {
  venuesJson: Promise<VenueJson>;
}) {
  const data = await venuesJson;

  return (
    <>
      {data.count}
      <div
        style={{
          margin: "20px",
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-around",
          alignContent: "space-around",
        }}
      >
        {data.data.map((cardItem) => (
          <Link
            key={cardItem.id}
            href={`/venue/${cardItem.id}`}
            className="w-1/5"
          >
            <Card venueName={cardItem.name} imgSrc={cardItem.picture} />
          </Link>
        ))}
      </div>
    </>
  );
}
