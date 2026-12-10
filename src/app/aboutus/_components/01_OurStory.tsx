import Image from "next/image";

export default function OurStory() {
  return (
    <section
      className=" grid grid-cols-subgrid col-[full] gap-y-6" >
      <Image src={`/file-bucket/our_story.png`}
       width={400} height={300} alt="The owners of night club" 
className="col-[full] row-1 lg:col-[content-start/center] w-full h-auto object-cover" />

      <article className="col-[content] row-2 lg:col-[center/content-end] lg:row-1 lg:pl-10 flex flex-col gap-4">
        <h2> <span className="text-(--pink)">01</span> I our story</h2>
        <h3> It started with oure love for <span>music</span> </h3>
        <p>It all started with three friends, a shared passion for music and a love for Copenhagen's nightlife. Our vision was simple: to create a place where people could come together, leave everyday life behind and lose themselves in the music. Located in the heart of Copenhagen, our nightclub brings together talented DJs, great cocktails and an atmosphere filled with energy. We believe the best nights are the ones you never planned, surrounded by good people and music that keeps you dancing until sunrise. For us, it's more than running a nightclub. It's about creating unforgettable nights and throwing the kind of party you never want to end.</p>
        <h3 className="text-(--pink)">Come for the music. Stay for the vibe.</h3>
      </article>
    </section>
  );
}

// Teskt og billeder er lavet af AI