"use client"
import React,{useState} from 'react';
import Link from "next/link";

const Shorten = () => {
    
    const [url, setUrl] = useState("");
    const [shorturl, setShorturl] = useState("");
    const [generated, setGenerated] = useState("");
    
    const generate=() => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });
        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };
        fetch("/api/links", requestOptions)
        .then((response) => response.json())
        .then((result) => {
            console.log(result);
            alert(result.message);
            if(result.success) {
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${result.shorturl}`);
                setUrl("");
                setShorturl("");
            }
        })
        .catch((error) => console.error(error));
    }
    
    return (
        <div className='mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg flex flex-col gap-4'>
            <h1 className='font-bold text-2xl'>Generate your short URLs</h1>
            <div className='flex flex-col gap-2'>
                <input type="text" className='px-4 py-2 focus:outline-purple-600 rounded-md' placeholder='Enter your URL' value={url} onChange={e => {setUrl(e.target.value)}} required />
                <input type="text" className='px-4 py-2 focus:outline-purple-600 rounded-md' placeholder='Enter your preferred short URL text' value={shorturl} onChange={e => {setShorturl(e.target.value)}} />
                <button onClick={generate} className='bg-purple-500 shadow-lg rounded-lg px-3 py-1 font-bold text-white'>Generate</button>
            </div>
            {generated && <p>
                <span className='font-bold text-lg'>Your Link: </span>
                <code><Link target='_blank' href={generated}>{generated}</Link></code>
            </p>}
        </div>
    )
}

export default Shorten
