import TitleCard from "../components/global/TitleCard";
import NewsLetter from "../components/Newsletter/newsletter";
import OurStory from "./_components/01_OurStory";
import TheExperience from "./_components/02_TheExperience";
import OpeningHoures from "./_components/03_OpeningHoures";
import FindUs from "./_components/04_FindUs";

export default async function Page() {
  await new Promise((r) => setTimeout(r, 1000));

  return (
    <>
      <TitleCard title="About us" />
      <section
        className="grid grid-cols-subgrid col-[full] bg-[url(/assets/background_images/pattern_bg.jpg)] bg-fixed bg-cover py-20 gap-y-20">
        <article className="col-[content] lg:col-[content-start/center] flex flex-col gap-3">
            <h1>Behind the vibe</h1>
            <h2>
              More than a night <span className="text-(--pink)"> club</span>
            </h2>
            <p>Were a Night club in tha heart of Copenhagen, bildt on music, people and a shard love for unforgettable nights our. A space where great music, good company, and an open mindset come together</p>
    
        </article>
        <OurStory />
        <TheExperience />
        <OpeningHoures />
        <FindUs />
      </section>
      <NewsLetter />
    </>
  );
}
// Teskt og billeder er lavet af AI