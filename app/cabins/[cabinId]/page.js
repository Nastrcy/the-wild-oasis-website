//import Image from "next/image";
export const dynamic = "force-dynamic";

import {getCabin} from "@/app/_lib/data-service";
import {getCabins} from "@/app/_lib/data-service";
import Reservation from "@/app/_components/Reservation";
import {Suspense} from "react";
import Spinner from "@/app/_components/Spinner";
import Cabin from "@/app/_components/Cabin";
import ReservationReminder from "@/app/_components/ReservationReminder";

export async function generateMetadata({params}) {
  const {cabinId} = params;
  const {name} = await getCabin(cabinId);

  return {
    title: `Cabin ${name}`,
  };
}

export async function generateStaticParams() {
  const cabins = await getCabins();

  return cabins.map((cabin) => ({
    params: {
      cabinId: cabin.id.toString(),
    },
  }));
}

export default async function Page({params}) {
  const cabin = await getCabin(params.cabinId);

  const {name} = cabin;

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Cabin cabin={cabin}></Cabin>

      <div>
        <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
          Reserve {name} today. Pay on arrival.
        </h2>
        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin}></Reservation>
          <ReservationReminder />
        </Suspense>
      </div>
    </div>
  );
}
