import Nav from "@/layout/nav";
import About from "./home/about";
import Facilities from "./home/facilities";
import Hero from "./home/hero";
import Room from "./home/room";
import Testimonials from "./home/testimonials";
import Footer from "@/layout/footer";

export default function Home() {
  return(
    <div>
      <Nav/>
      <Hero/>
      <About/>
      <Room/>
      <Facilities/>
      <Testimonials/>
      <Footer/>

    </div>
  )
}
