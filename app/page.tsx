import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaCode } from "react-icons/fa";
import { FiArrowRightCircle } from "react-icons/fi";
import { HiOutlineLightBulb } from "react-icons/hi";
import { IoIosPeople } from "react-icons/io";
import { IoArrowDownCircleOutline, IoBriefcaseSharp, IoMusicalNotesSharp, IoRibbonSharp } from "react-icons/io5";
import { RiGraduationCapFill } from "react-icons/ri";

export default function Home() {
  return (
      <main className="bg-[#081426]">
       <section className="relative  bg-[url('/images/raca.jpg')] bg-cover w-full h-150 ">
         <div className="absolute inset-0 bg-black/70"></div>
         <header className="absolute index-200 flex gap-80 pt-5 pb-5 justify-center items-center w-full h-20 bg-black/70 border-b-1 border-[#FFC21A]">
           <Image src="/images/racafavi.jpg" alt="" width={200} height={200} className="w-14 h-10 rounded-lg"/>

           <div className="flex gap-5 ">
            <Link className="text-[#FFC21A]" href="/">Home</Link>
            <Link href=" ">Music School</Link>
            <Link href=" ">Tech School</Link>
            <Link href=" ">Corprate</Link>
            <Link href=" ">About Us</Link>
            <Link href=" ">Contact</Link>
           </div>

           <Link className="border-2 border-[#FFC21A]  text-[#FFC21A] rounded-2xl py-2 px-6 flex items-center gap-4" href=" ">Get Started <FaArrowRight/></Link>

         </header>
         <div className="absolute index-200 bg-[#05070D] rounded-xl flex flex-col items-center w-300 h-30 pt-1 top-135 left-40">
          <div className="flex items-center">
            <h3 className="font-bold text-7xl text-[#FFC21A] ">ONE VISION.</h3>
            <h3 className="font-bold text-7xl italic">THREE WORLDS.</h3>
          </div>
          <p className="text-4xl ">Creativity meets innovation</p>
         </div>
       </section>

       <section className="mt-30">
         <p className="text-[#FFC21A] text-center text-4xl font-bold italic">Explore Music, Technology and Corporate services under RACA NIGERIA</p>
         {/* <IoArrowDownCircleOutline className="text-4xl text-black"/> */}

         <article className="flex gap-6 justify-center mt-10">
          <div className="relative bg-[url('/images/music.png')] bg-cover w-100 h-80 rounded-xl">
          <div className="absolute inset-0 bg-black/50 rounded-xl"></div>

          <div className="absolute index-10 top-7 left-10 w-10 h-10 rounded-full border-2 border-amber-400 flex items-center justify-center text-[#FFC21A] text-2xl">
            <IoMusicalNotesSharp/>
          </div>

          <span className="absolute index-10 top-17 left-10 ">
            <h5 className="font-black text-4xl pb-2 pt-1">RACA</h5>
            <h6 className="text-[#FFC21A] font-bold text-4xl pb-2">MUSIC SCHOOL</h6>
          
            <p className="text-2xl">Learn, Create and <br/>Master the art of Music.</p>
          </span>

          <span className="absolute index-10 left-10 top-63 py-2 px-8 bg-[#FFC21A] rounded-2xl text-black text-2xl flex items-center gap-4">
            <p className="font-bold italic">Explore Music</p>
            <Link href=" ">  <FiArrowRightCircle/> </Link>
          </span>

          </div>

          <div className="relative bg-[url('/images/tech.png')] bg-cover w-100 h-80 rounded-xl">
          <div className="absolute inset-0 bg-[#001B45]/50 rounded-xl"></div>

          <div className="absolute index-10 top-7 left-10 w-10 h-10 rounded-full border-2 border-[#008CFF]  flex items-center justify-center text-[#006bc2] text-2xl bg-black">
            <FaCode/>
            
          </div>

          <span className="absolute index-10 top-17 left-10 ">
            <h5 className="font-black text-4xl pb-2 pt-1">RACA</h5>
            <h6 className="text-[#27dfff] font-bold text-4xl pb-2">TECH SCHOOL</h6>
          
            <p className="text-2xl">Build digital skills and <br/>create the future.</p>
          </span>

          <span className="absolute index-10 left-10 top-63 py-2 px-8 bg-[#00D9FF] rounded-2xl text-black text-2xl flex items-center gap-4">
            <p className="font-bold italic">Explore Technology</p>
            <Link href=" ">  <FiArrowRightCircle/> </Link>
          </span>

          </div>

          

          <div className="relative bg-[url('/images/corprate.png')] bg-cover w-100 h-80 rounded-xl">
          <div className="absolute inset-0 bg-[#002B19]/60 rounded-xl"></div>

          <div className="absolute index-10 top-7 left-10 w-10 h-10 rounded-full border-2 border-[#39E91F]  flex items-center justify-center text-[#39E91F] text-2xl bg-black">
           <IoBriefcaseSharp />
            
          </div>

          <span className="absolute index-10 top-17 left-10 ">
            <h5 className="font-black text-4xl pb-2 pt-1">RACA</h5>
            <h6 className="text-[#39E91F] font-bold text-4xl pb-2">CORPRATE</h6>
          
            <p className="text-2xl">Discover our services and <br/>business solutions.</p>
          </span>

          <span className="absolute index-10 left-10 top-63 py-2 px-8 bg-[#39E91F] rounded-2xl text-black text-2xl flex items-center gap-4">
            <p className="font-bold italic">Explore Corprate</p>
            <Link href=" ">  <FiArrowRightCircle/> </Link>
          </span>

          </div>
         </article>
       </section>

       <section className="flex gap-20 justify-center mt-20 mb-5">
        <div className="flex gap-4 items-center">
          <RiGraduationCapFill className="text-[#FFC21A] text-4xl" />
          <p>Expert Trainers</p>
        </div>

        <hr className="h-10 w-0.5 bg-[#FFC21A] rounded-lg" />

        <div className="flex gap-4 items-center">
          <IoRibbonSharp className="text-[#FFC21A] text-4xl"/>
          <p>Hands-On training</p>
        </div>

        <hr className="h-10 w-0.5 bg-[#FFC21A] rounded-lg" />

        <div className="flex gap-4 items-center">
          <HiOutlineLightBulb className="text-[#FFC21A] text-4xl" />
          <p>Innovative Solutions</p>
        </div>

        <hr className="h-10 w-0.5 bg-[#FFC21A] rounded-lg" />

        <div className="flex gap-4 items-center">
          <IoIosPeople className="text-[#FFC21A] text-4xl"/>
          <p>A Greater Future</p>
        </div>
       </section>
      </main>
    
  );
}
