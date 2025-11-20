"use client"
import React,{useState,useEffect} from 'react';
import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export default function Home() {
    
    const [urllist, setUrllist] = useState([]);
    
    const fetchList=() => {
        const requestOptions = {
            method: "GET",
            redirect: "follow"
        };
        fetch("/api/links", requestOptions)
        .then((response) => response.json())
        .then((result) => {
            console.log(result.linklist)
            setUrllist(result.linklist);
        })
        .catch((error) => console.error(error));
    }
    
    useEffect(() => {
        fetchList();
    }, []);
    
    return (
        <main className="bg-purple-100 py-5">
            <section className="grid grid-cols-2 min-h-[50vh]">
                <div className="flex flex-col gap-4 items-center justify-center">
                    <p className={`px-12 text-3xl font-bold ${poppins.className} text-center`}>The best URL Shortner in the market</p>
                    <p className="px-24 text-center">We are the most straightfoward URL Shortener in the world. Most of the url shorteners will track you or ask you to give your details for login. We understand your needs and hence we have created this URL shortener</p>
                    <p className='flex gap-3 justify-start'>
                        <Link href="/shorten"><button className='bg-purple-500 shadow-lg rounded-lg px-3 py-1 font-bold text-white'>Try Now</button></Link>
                        <Link href="/github"><button className='bg-purple-500 shadow-lg rounded-lg px-3 py-1 font-bold text-white'>Github</button></Link>
                    </p>
                </div>
                <div className="flex justify-start relative">
                    <Image className="mix-blend-darken" src={"/vector.jpg"} alt="image vector" fill={true} />
                </div>
            </section>
            <section className="my-3 mx-8 relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-gray-500">
                <h2 className="text-2xl font-bold text-center py-2 border-b border-gray-500">Table of All Links</h2>
                <table className="w-full text-md text-ceneter text-body">
                    <thead className="bg-neutral-secondary-soft border-b border-gray-500">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Short URL
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Target URL
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Total Clicks
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Last Visited
                            </th>
                            {/* <th scope="col" className="px-6 py-3 font-medium">
                                Action
                            </th> */}
                        </tr>
                    </thead>
                    <tbody>
                    {urllist && urllist.map(item => 
                        <tr key={item.shorturl} className="odd:bg-neutral-primary even:bg-neutral-secondary-soft border-b border-gray-500">
                            <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                                <Link href={`${process.env.NEXT_PUBLIC_HOST}/${item.shorturl}`}>{item.shorturl}</Link>
                            </th>
                            <td className="px-6 py-4 text-center">
                                <Link href={item.url}>{item.url}</Link>
                            </td>
                            <td className="px-6 py-4 text-center">
                                {item.visitHistory.length}
                            </td>
                            <td className="px-6 py-4 text-center">
                                {item.visitHistory.length>0 ? new Date(item.visitHistory[item.visitHistory.length-1].timestamp).toLocaleString("en-In") : "No Visits"}
                            </td>
                            {/* <td className="px-6 py-4 text-center">
                                <Link href="/"><button className="bg-purple-400 px-3 py-1 rounded-lg text-gray-50 font-medium text-fg-brand hover:bg-purple-300 mr-2">Delete</button></Link>
                                <Link href="/"><button className="bg-purple-400 px-3 py-1 rounded-lg text-gray-50 font-medium text-fg-brand hover:bg-purple-300 mr-2">Check Status</button></Link>
                            </td> */}
                        </tr>
                    )}
                    </tbody>
                </table>
            </section>
        </main>
    );
}
