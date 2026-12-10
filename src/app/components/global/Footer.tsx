import Image from "next/image";
import Logo from "./Logo";
import { BsFacebook } from "react-icons/bs";
import { FaSnapchatGhost } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { AiOutlineX } from "react-icons/ai";
export default function Footer() {
  return (
    <>
      <footer className=" py-20 relative @container bg-fixed bg-[linear-gradient(rgb(10_0_10/0.9),rgb(10_0_10/0.9)),url('/assets/background_images/footerbg.jpg')] bg-cover bg-center">
        <article className="w-full z-10 top-[25%] ">
          <section className="grid @3xl:grid-cols-3 items-start">
            <div className="mx-auto grid gap-y-2  ">
              <Logo />
              <h4 className=" mt-5 text-(--pink)">Location</h4>
              <p>Kompagnistræde 278</p>
              <p>1265 Købehavn K</p>
              <h4 className=" mt-3 text-(--pink)">Opening Hours</h4>
              <p>WED - THU: 22:30 - 03:00 </p>
              <p>
                FRI: <span className="px-6">  </span>Closed{" "}
              </p>
              <p>SAT - SUN: 23:00 - 05:00</p>
            </div>

            <section className=" @max-3xl:hidden @3xl:mx-auto grid grid-cols-[auto_1fr] gap-8 ">
              <h4 className="uppercase text-(--pink)">news</h4>
              <div className="grid col-span-2 grid-cols-subgrid ">
                <Image src="/assets/content/recent_post1.jpg" width={120} height={120} alt="newsimg1" />
                <div className="max-w-[50ch]">
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting.</p>
                  <p className="text-(--pink) mt-5 ">April 17, 2026</p>
                </div>
              </div>
              <div className="grid col-span-2 grid-cols-subgrid">
                <Image src="/assets/content/recent_post2.jpg" width={120} height={120} alt="newsimg1" />
                <div className="max-w-[50ch]">
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting.</p>
                  <p className="text-(--pink) mt-5  ">April 17, 2026</p>
                </div>
              </div>
            </section>
            <section className=" @max-3xl:hidden @3xl:mx-auto grid grid-cols-[auto_1fr] gap-y-8 gap-7 ">
              <h4 className="uppercase grid col-span-2  text-(--pink)">Recent Posts</h4>
              <div className=" grid items-start col-span-2 grid-cols-subgrid">
                <AiOutlineX className=" size-5  fill-(--pink)" />
                <div className="max-w-[50ch]">
                  <p>It is a long established fact that a reader will be distracted by the readable... </p>
                  <p className="text-(--pink)  mt-3  ">5 hours ago</p>
                </div>
              </div>
              <div className=" grid col-span-2 grid-cols-subgrid items-start">
                <AiOutlineX className=" size-5 fill-(--pink)" />
                <div className="max-w-[50ch]">
                  <p>It is a long established fact that a reader will be distracted by the readable... </p>
                  <p className="text-(--pink) mt-7">5 hours ago</p>
                </div>
              </div>
            </section>
          </section>
          <section className="mt-10 @3xl:translate-y-1/2">
            <p className="text-center @3xl:translate-y-10">Stay Connected With Us </p>
            <article className="flex justify-center gap-5 mt-3 @3xl:translate-y-10 ">
              <BsFacebook className="border-2 px-2 size-9" />
              <FaSnapchatGhost className="border-2 px-2 size-9  " />
              <FaInstagram className="border-2 px-2 size-9" />
            </article>

            <div className="grid grid-cols-1 mt-5 items-center text-center opacity-50 @3xl:flex justify-between mx-5">
              <p className=" opacity-50 hidden @3xl:block">Night Club - All Rights Reserved</p>
              <p className=" opacity-50 @3xl:hidden">Night Club</p>
              <p className=" opacity-50 @3xl:hidden">All Rights Reserved</p>

              <p className=" opacity-50 mt-8 @3xl:mt-0">Copyright © NightClub</p>
            </div>
          </section>
        </article>
      </footer>
    </>
  );
}
