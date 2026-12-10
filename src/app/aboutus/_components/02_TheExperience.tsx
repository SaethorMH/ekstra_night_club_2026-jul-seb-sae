import Image from "next/image";

export default function TheExperience() {
  return (
    <section
      className=" 
      grid
  grid-cols-subgrid
  col-[full]
  gap-y-6
      "
    >
      <Image
        src={`/file-bucket/our-vision-dancefloor.png`}
        width={700}
        height={600}
        alt="Maps over copenhagen"
        className="
       col-[full]
  row-1
  lg:col-[center/content-end]
  w-full
  h-auto
  object-cover
          "
      />

      <article
        className="
  col-[content]
  row-2
  lg:col-[content-start/center]
  lg:row-1
  lg:pr-10
  flex
  flex-col
  gap-4
      "
      >
        <h2> <span className="text-(--pink)">02</span> I THE EXPERIENCE
        </h2>
        <h3>
          More than just a <span className="text-(--pink)"> night out</span>
        </h3>
        <p>From the first cocktail to the last beat, every detail is designed to make your night unforgettable. Enjoy handcrafted cocktails at the bar, share a moment with friends in our lounge or lose yourself on the dancefloor as our DJs bring the night to life. Whether you're celebrating something special or simply looking for a break from everyday life, we bring together everything you need for an unforgettable night in the heart of Copenhagen.</p>
 <h3 className="text-(--pink)">See you on the dancefloor.</h3>

      </article>
    </section>
  );
}

// Teskt og billeder er lavet af AI