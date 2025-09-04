import Image from "next/image"
import img from '../../assets/image/Frame 1618873116.svg'
import img1 from '../../assets/image/Frame 1618873118.svg'
import img2 from '../../assets/image/Frame 1618873116 (1).svg'
import icon from '../../assets/icons/Vector (11).svg'
export default function Room() {
    return(
        <div className="w-full pb-29">
         <div className="flex flex-col gap-[80px] container mx-auto px-8">
             <div className="flex flex-col">
              <div className="flex lg:justify-center ">
                    <p className="courgette-regular text-[#E17245] font-normal text-[32px]">Rooms & Suites</p>
                    <p className="border-b w-20 border-[#E17245]"></p>
                </div>
                <div className="flex flex-col  lg:items-center">
                    <h1 className="playfair-display font-bold text-[48px]">Find Your Perfect Stay</h1>
                    <p className="text-[20px] font-normal text-[#4A2E24] lg:w-[57%] lg:text-center">Choose from our range of thoughtfully furnished rooms—from cozy singles to elegant suites—all equipped to make your stay effortless.</p>
                </div>
          </div>
           <div className="flex flex-col gap-[40px]">
             <div className="l xl:w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-[80px] ">
                          <div className="relative border w-[250px] h-[350px] xl:w-[300px] xl:h-[400px] rounded-xl border-[#E17245] bg-[#FAF5EF]">
                               <div className="relative -bottom-8 -right-10">
                                   <Image className="w-full "  alt="vector" src={img} />
                                   <div className="flex flex-col mt-3">
                                    <p className="text-[#E17245] text-[24px] font-semibold">Standard Room</p>
                                    <p className="text-sm font-extralight">₦30,000/night</p>
                                   </div>
                               </div>
                          </div>
                          <div className="relative border w-[250px] h-[420px]  xl:w-[300px] xl:h-[500px] rounded-xl border-[#E17245] bg-[#FAF5EF]">
                               <div className="relative -bottom-8 -right-10">
                                   <Image className="w-full "  alt="vector" src={img1} />
                                   <div className="flex flex-col mt-3">
                                    <p className="text-[#E17245] text-[24px] font-semibold">Deluxe Room</p>
                                    <p className="text-sm font-extralight">₦60,000/night</p>
                                   </div>
                               </div>
                          </div>
                           <div className="relative border w-[250px] h-[350px] xl:w-[300px] xl:h-[400px] rounded-xl border-[#E17245] bg-[#FAF5EF]">
                               <div className="relative -bottom-8 -right-10">
                                   <Image className="w-full "  alt="vector" src={img2} />
                                   <div className="flex flex-col mt-3">
                                    <p className="text-[#E17245] text-[24px] font-semibold">Excecutive Suite</p>
                                    <p className="text-sm font-extralight">₦100,000/night</p>
                                   </div>
                               </div>
                          </div>
                      </div>
                       <div className="flex justify-center">
                        <button className=" flex items-center cursor-not-allowed gap-4 text-[16px] font-semibold bg-[#E17245] px-[16px] py-[20px] rounded-[16px] shadow-xl text-white"> Explore More
                             <span>
                            <Image className=""  alt="vector" src={icon} />
                        </span>
                        </button>
                    </div>
           </div>
         </div>
        </div>
    )
}