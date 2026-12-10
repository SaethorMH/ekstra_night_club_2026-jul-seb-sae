import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function FindUs() {
  return (
    <section
      className="
     grid
  grid-cols-subgrid
  col-[full]
  gap-y-6"
    >
      <Image src={`/file-bucket/nightclub_maps.png`} width={700} height={600} alt="Maps over copenhagen" 
     className="  
       col-[full]
  row-1
  lg:col-[content-start/center]
  w-full
  h-auto
  object-cover
          "
      />
      <article
        className="   
  col-[content]
  row-2
  lg:col-[center/content-end]
  lg:row-1
  lg:pl-10
  flex
  flex-col
  gap-4
        ">
        <h2>
          <span className="text-(--pink)">04</span> I Find us
        </h2>
        <h3>In the heart of Copenhagen</h3>
        <p>You will find us in the centre of Copenhagen, close to the metro station at Gammel Strand. The area offers many dining opportunities, ranging from fine dining experiences to a quick club sandwich.</p>
<div className="flex items-center gap-3 mt-6">

  <FaMapMarkerAlt
    className="fill-(--pink) text-4xl shrink-0"
  />

  <div className="flex flex-col">
    <h3>Kompagnistræde 278</h3>
    <h4>1208 København</h4>
  </div>

</div>
      </article>
    </section>
  );
}
// Teskt og billeder er lavet af AI
