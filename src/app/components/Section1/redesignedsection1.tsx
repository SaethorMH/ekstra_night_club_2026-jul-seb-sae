"use client";
import SectionTitle from "../global/SectionTitle";
import Logo from "../global/Logo";
import Image from "next/image";
import { SpotlightButton } from "../buttons/BookTableButton";

export default function RedesignedSection1() {
  return (
    <section className=" col-[full] py-20">
      <SectionTitle title="Welcome to the nightclub" />
      <section className="@container">
        <article className=" @3xl:grid grid-cols-2 items-start m-10">
          <div className="grid @3xl:grid-cols-subgrid grid-rows-3 ">
            <h1 className="text-5xl m-3">Where the night begins</h1>
            <p className="max-w-[65ch] m-3">
              Copenhagen's after-dark home for dancing until sunrise. Tucked
              away on Kompagnistræde, our doors open four nights a week, from
              Wednesday to Sunday, when the city starts to slow down and we're
              just getting started.
            </p>
            <p className="m-4">
              Check the latest events to see who's playing, and plan your night
              with us.
            </p>
            <div className="p-4">
              <SpotlightButton title="See events" href="/events" />
            </div>
          </div>

          <Image
            src="/assets/content/blog_full1.jpg"
            width={300}
            height={300}
            alt="dancing"
            className="object-cover w-full aspect-3/2"
          />
        </article>
      </section>
    </section>
  );
}
