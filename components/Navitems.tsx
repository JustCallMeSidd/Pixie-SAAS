'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import {cn} from "@/lib/utils";
const navitems=[
  {label:'Home',href:'/'} ,
  {label:'Companions',href:'/companions'} ,
  {label:'My Journey',href:'/my-journey'}
]
const Navitems = () => {

  const pathname =usePathname();
  return (
    <nav className="flex Items-center gap-4">
      {navitems.map(({label, href}) => (
        <Link href={href} key={label} className={cn(pathname == href && 'text-primary font-semibold', 'hover:text-primary transition-all')}>
          {label}
        </Link>
      ))}
    </nav>
  )
}

export default Navitems
