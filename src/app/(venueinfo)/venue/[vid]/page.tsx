import getVenue from "@/libs/getVenue";
import Image from "next/image";

export default async function CardDetailPage({
  params,
}: {
  params: Promise<{ vid: string }>;
}) {
  const { vid } = await params;
  const venueDetail = await getVenue(vid);
  const data = venueDetail.data;

  return (
    <main className="text-center p-5">
      <div className="flex flex-row my-5">
        <Image
          src={data.picture}
          alt={`Image of ${data.name}`}
          width={0}
          height={0}
          sizes="100vw"
          className="rounded-lg w-[30%]"
        />
        <div className="text-md mx-5 text-left">
          <div className="font-semibold text-lg">{data.name}</div>
          <div className="mt-2">{data.description}</div>
          <div className="mt-2">{data.address}</div>
          <div className="mt-2">{data.tel}</div>
          <div className="mt-2">Daily rate: {data.dailyrate}</div>
        </div>
      </div>
    </main>
  );
}
