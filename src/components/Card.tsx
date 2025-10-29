import { Rating } from "@mui/material";
import InteractiveCard from "./InteractiveCard";
import Image from "next/image";
import React from "react";
export default function Card({
  venueName,
  imgSrc,
  onChangeRating,
}: {
  venueName: string;
  imgSrc: string;
  onChangeRating?: Function;
}) {
  const [value, setValue] = React.useState<number | null>(0);
  return (
    <InteractiveCard contentName={venueName}>
      <div className="w-full h-[70%] relative rounded-t-lg">
        <Image
          src={imgSrc}
          alt="Product Picture"
          fill={true}
          objectFit="cover"
          className="object-cover rounded-t-lg"
        />
      </div>
      <div className="w-full h-[15%] p-[10px]">{venueName}</div>
      <div
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()} // for keyboard users
      >
        {onChangeRating ? (
          <Rating
            id={`${venueName} Rating`}
            name={`${venueName} Rating`}
            data-testid={`${venueName} Rating`}
            className="block h-[10%] text-sm rounded-md mx-2 my-2 px-4 py-4 text-white shadow"
            value={value}
            onChange={(event, newValue) => {
              // event.stopPropagation();
              setValue(newValue);
              onChangeRating(venueName, newValue);
            }}
          />
        ) : (
          ""
        )}
      </div>
    </InteractiveCard>
  );
}
