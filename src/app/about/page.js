import Hero from "@/component/about/hero";
import Offer from "@/component/about/offer";
import Footer from "@/layout/footer";
import Nav from "@/layout/nav";

export default function About() {
    return(
        <div>
            <Nav/>
            <Hero/>
            <Offer/>
            <Footer/>
        </div>
    )
}