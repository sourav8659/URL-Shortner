import React from 'react'
import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="h-16 bg-purple-700 px-16 py-7 flex justify-between items-center text-white">
            <div className="logo font-bold text-lg"><Link href="/">XYZUrlShortner</Link></div>
            <ul className="flex justify-center gap-4 items-center">
                <Link href="/"><li>Home</li></Link>
                <Link href="/shorten"><li>Shorten</li></Link>
                <li className='flex gap-3'>
                    <Link href="/shorten"><button className='bg-purple-500 shadow-lg rounded-lg px-3 py-1 font-bold'>Try Now</button></Link>
                    <Link href="/github"><button className='bg-purple-500 shadow-lg rounded-lg px-3 py-1 font-bold'>Github</button></Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar
