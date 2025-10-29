"use client";
import { useEffect, useReducer, useState } from "react";
import Card from "./Card";
import Link from "next/link";
import getVenues from "@/libs/getVenues";

// Shape of a single venue item (align with your API)
interface VenueItem {
  id: string;
  name: string;
  picture: string;
  address?: string;
  tel?: string;
  dailyrate?: number;
  // add other fields if needed
}

// Shape of the response from getVenues()
interface VenueResponse {
  success: boolean;
  count: number;
  pagination: Record<string, unknown> | null;
  data: VenueItem[];
}

// Discriminated union for reducer actions
type CompareAction =
  | { type: "add"; venueName: string; rating: number }
  | { type: "remove"; venueName: string };

export default function CardPanel() {
  // ✅ Give the state a proper type
  const [cardResponse, setCardResponse] = useState<VenueResponse | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const venues = await getVenues(); // should return VenueResponse
      setCardResponse(venues);
    };
    fetchData();
  }, []);

  const compareReducer = (
    compareList: Map<string, number>,
    action: CompareAction
  ) => {
    switch (action.type) {
      case "add": {
        const newList = new Map(compareList);
        newList.set(action.venueName, action.rating);
        return newList;
      }
      case "remove": {
        const newList = new Map(compareList);
        newList.delete(action.venueName);
        return newList;
      }
      default:
        return compareList;
    }
  };

  const [compareList, dispatchCompare] = useReducer(
    compareReducer,
    new Map<string, number>()
  );

  if (!cardResponse) return <p>Card Venue is Loading...</p>;

  // After the guard, cardResponse is non-null
  const { data } = cardResponse;

  return (
    <div>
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
        {data.map((cardItem) => (
          <Link
            key={cardItem.id} // ✅ key to silence React warning
            href={`/venue/${cardItem.id}`}
            className="w-1/5"
          >
            <Card
              venueName={cardItem.name}
              imgSrc={cardItem.picture}
              onChangeRating={(venue: string, rating: number) =>
                dispatchCompare({ type: "add", venueName: venue, rating })
              }
            />
          </Link>
        ))}
      </div>

      <div className="w-full text-xl font-medium">
        Venue List with Ratings: {compareList.size}
      </div>

      {Array.from(compareList).map(([venue, rating]) => (
        <div
          data-testid={venue}
          key={venue}
          onClick={() => dispatchCompare({ type: "remove", venueName: venue })}
        >
          {venue} : {rating}
        </div>
      ))}
    </div>
  );
}
