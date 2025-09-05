import Image from "next/image"
export default function PropertyCard({myProps}) {
    return(
        <div>
             <div>
        <Image className='w-full' src={myProps.image} alt="" />
      </div>
      <div className=' px-3 flex flex-col gap-3 py-3 lg:py-6  text-[#4A2E24] '>
        <h2 className='text-[16px] lg:text-[28px] font-semibold'>{myProps.type}</h2>
        <p className='font-normal md:text-[17px] text-[14px]  '>{myProps.price}</p>
      </div>
        </div>
    )
}