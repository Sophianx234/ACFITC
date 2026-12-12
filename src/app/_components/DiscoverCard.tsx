import Image from "next/image"
import MissionInfo from "./MissionInfo"

interface DiscoverCardProps {
  title: string;
  description: string;
  stats: {
    number: number;
    label: string;
  }[];
  src: string;
  reverse?: boolean; // optional prop to reverse grid layout
}
function DiscoverCard({title,description,stats,src,reverse=false}:DiscoverCardProps) {
  if(!reverse)
  return (
    
      <div
      className={`gap-6 md:gap-12 grid grid-cols-1 md:grid-cols-2 items-center md:gap-x-28 mb-14 md:mb-20
      `}
    >
        <div>
          <Image
            src={src}
            alt={title}
            width={600}
            height={400}
            className="rounded-lg shadow-md object-cover w-full h-64 md:h-96"
          />
        </div>
        <div>
          <h3 className="text-3xl tracking-wide font-bold uppercase font-bebas text-black mb-2">{title}</h3>
          <p className="text-gray-600 mb-6 md:pr-6">
            {description}
          </p>
          <div className="flex flex-wrap gap-6 md:gap-0 md:space-x-10">
            {stats.map(stat=><MissionInfo key={stat.label} digit={stat.number} desc={stat.label} style="text-[#237338]"/>)}
            

            
          </div>
        </div>
      </div>
  )
  if(reverse){
  return (
    <div
      className={`gap-6 md:gap-12 items-center grid grid-cols-1 md:grid-cols-2 md:gap-x-28 mb-14 md:mb-20 `}
    >
        
        <div className="order-2 md:order-1">
          <h3 className="text-3xl tracking-wide font-bold uppercase font-bebas text-black mb-2">{title}</h3>
          <p className="text-gray-600 mb-6 md:pr-6">
            {description}
          </p>
          <div className="flex flex-wrap gap-6 md:gap-0 md:space-x-10">
            {stats.map(stat=><MissionInfo key={stat.label} digit={stat.number} desc={stat.label} style="text-[#237338]"/>)}
            

            
          </div>
        </div>
        <div className="order-1 md:order-2">
          <Image
            src={src}
            alt={title}
            width={600}
            height={400}
            className="rounded-lg shadow-md object-cover w-full h-64 md:h-96"
          />
        </div>
      </div>
  )
}
}

export default DiscoverCard
