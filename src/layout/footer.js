
import Image from "next/image"
import logo from '../assets/icons/Logo.svg'
import Link from "next/link";
import call from '../assets/icons/material-symbols_call.svg'
import email from '../assets/icons/mdi_location.svg'
import locate from '../assets/icons/ic_baseline-email.svg'
import facebook from '../assets/icons/ic_baseline-facebook.svg'
import insta from '../assets/icons/Vector (12).svg'
import youtube from '../assets/icons/mdi_youtube.svg'
import twitter from '../assets/icons/mdi_twitter.svg'
export default function Footer() {
    return(
        <div className="w-full bg-[#4A2E24] py-20 text-white">
            <div className="container mx-auto flex flex-col gap-[100px]  px-10">
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-[199px] xl:gap-[299px] px-10">
                    <div>
                     <Link href='/' className="flex gap-2  items-center text-[23px] font-bold">
                    <Image className=" "  alt="vector" src={logo} />
                </Link>
                </div>
                <div className="flex flex-col lg:flex-row gap-[72px]">
                     <div className='flex flex-col gap-[16px]'>
                        <h1 className='text-[23px] font-bold mb-4 text-[#E17245]'>Quick Links</h1>
                       <Link href='/'>
                    <p className="cursor-pointer hover:text-[#E17245] transition-colors">Home</p>
                    </Link>
                        <Link href='/about'>
                    <p className="cursor-pointer hover:text-[#E17245] transition-colors">About us</p>
                    </Link>
                        <p className='cursor-not-allowed'>Contact Us</p>
                        <p className='cursor-not-allowed'>Terms and Conditions</p>
                        <p className='cursor-not-allowed'>Privacy Policy</p>
                    </div>
                 <div className='flex flex-col gap-2'>
                    <div>
                        <h1 className='text-[22px] lg:text-[23px] font-bold text-[#E17245] mb-4'>Contact Information</h1>
                    </div>
                    <div className='flex text-[15px] gap-3 font-normal '>
                    <Image className="" alt="vector" src={call}/>
                    <p>+234 916 034 3983</p>
                    </div>
                    <div className='flex text-[15px] gap-3 font-normal'>
                    <Image className="" alt="vector" src={email}/>
                    <p>contactus@stinohotels.com</p>
                    </div>
                     <div className='flex text-[15px] gap-3 font-normal'>
                          <Image className="" alt="vector" src={locate}/>
                          <p>12 Elegushi Street, Lekki, Lagos</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                   <div>
                     <p className="text-[23px] font-bold text-[#E17245] mb-4">Follow Us</p>
                   </div>
                   <div className="flex gap-3">
                     <Image className="cursor-not-allowed" alt="vector" src={facebook}/>
                    <Image className="cursor-not-allowed" alt="vector" src={twitter}/>
                    <Image className="cursor-not-allowed" alt="vector" src={insta}/>
                    <Image className="cursor-not-allowed" alt="vector" src={youtube}/>
                   </div>
                </div>
                </div>
                </div>
                <div>
                    <p className="text-[14px] text-center font-normal text-[#E17245]">© Copyrights reserved by Stino hotels</p>
                </div>
            </div>
        </div>
    )
}