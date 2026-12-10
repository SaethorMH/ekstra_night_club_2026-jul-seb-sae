import TitleCard from "../components/global/TitleCard";
import Image from "next/image";
import BookTableButton from "../components/buttons/BookTableButton";


 
export default async function Services(){
     await new Promise((r) => setTimeout(r, 1000));
    return (
      <>
        <TitleCard title="Services" />
        <section className="@container">
          <article className="@3xl:grid grid-cols-[auto_1fr] mx-5">
            <section className="@3xl:grid grid-cols-2 col-span-2">
              <Image src="/assets/content/thumb1.jpg" width={200} height={200} alt="services" className="object-cover w-full aspect-16/9 order-1 " />
              <div className="p-10">
                <h2 className="text-(--pink) p-3">Table Reservations</h2>
                <p className="max-w-[55ch] p-3">Reserve a table close to the dance floor and skip the wait. Perfect for birthdays, reunions or just a night out where you'd rather not stand. Book ahead for Wednesday to Sunday nights.</p>
                <div className="p-2 m-2">
                  <BookTableButton href="/booktable" />
                </div>
              </div>
            </section>
            <section className="@3xl:grid grid-cols-2 col-span-2">
              <Image src="/assets/content/reastaurant_1.jpg" width={200} height={200} alt="restaurant" className="object-cover w-full aspect-16/9" />
              <div className="p-10 ">
                <h2 className="text-(--pink) p-3">Restaurant</h2>
                <p className="max-w-[55ch] p-3 ">The night doesn't have to start on the dance floor. Before the music takes over, settle in at our restaurant on Kompagnistræde, where good food, warm lighting and a relaxed pace set the mood for what comes next. Come early, stay late, and let the evening unfold the way you want it to.</p>
              </div>
            </section>
            <section className="@3xl:grid grid-cols-2 col-span-2">
              <Image src="/assets/content/thumb2.jpg" width={200} height={200} alt="restaurant" className="object-cover w-full aspect-16/9 order-1" />
              <div className="p-10">
                <h2 className="text-(--pink) p-3">Bar</h2>
                <p className="max-w-[55ch] p-3">Every good night has a heart, and ours is the bar. Pull up a stool, catch the bass through the walls and let our bartenders take care of the rest. Whether you're here for the first round or the last call, there's always something cold, something strong or something new waiting for you.</p>
              </div>
            </section>
          </article>
        </section>
      </>
    );
   
}