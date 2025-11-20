import {NextResponse} from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req,{params}) {
    const url=(await params).url;
    const client=await clientPromise;
    const db=client.db("XYZUrlShortner");
    const collection=db.collection("url");
    
    const doc=await collection.findOne({shorturl: url});
    if(doc) {
        await collection.updateOne(
            {shorturl: url},
            {
                $push: {
                    visitHistory: {
                        timestamp: Date.now()
                    }
                }
            }
        );
        return NextResponse.redirect(doc.url,{status: 302});
    } else
        return new Response(null,{status: 404});
}