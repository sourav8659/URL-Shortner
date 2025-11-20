import clientPromise from "@/lib/mongodb";
import {nanoid} from "nanoid";

export async function POST(request) {
    
    const contentType=request.headers.get("content-type");
    let body;
    if(contentType?.includes("application/json")) {
        body=await request.json();
    } else if (contentType?.includes("application/x-www-form-urlencoded") ||contentType?.includes("multipart/form-data")) {
        const form=await request.formData();
        body=Object.fromEntries(form);
    }
    
    if(!body.url)
        return Response.json({success: false, message: "URL is missing"}, {status: 400});
    
    const client=await clientPromise;
    const db=client.db("XYZUrlShortner");
    const collection=db.collection("url");
    const shortid=body.shorturl||nanoid(8);
    
    const doc=await collection.findOne({shorturl: shortid});
    if(doc)
        return Response.json({success: false, message: "URL already exists"}, {status: 409});
    
    const result=await collection.insertOne({
        url: body.url,
        shorturl: body.shorturl || shortid,
        visitHistory: []
    });
    
    return Response.json({success: true, message: "URL generated successfully", shorturl: shortid}, {status: 200});
}

export async function GET() {
    const client=await clientPromise;
    const db=client.db("XYZUrlShortner");
    const collection=db.collection("url");
    
    const list=await collection.find().toArray();
    
    return Response.json({linklist: list},{status: 200});
}