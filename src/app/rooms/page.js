import Hero from "@/component/rooms/hero";
import Property from "@/component/rooms/property";
import Footer from "@/layout/footer";
import Nav from "@/layout/nav";

export default function Rooms() {
    return(
        <div>
            <Nav/>
            <Hero/>
            <Property/>
            <Footer/>
        </div>
    )
}