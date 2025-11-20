import clientPromise from "@/lib/mongodb";

export async function GET(req,{params}) {
    const url=(await params).code;
    const client=await clientPromise;
    const db=client.db("XYZUrlShortner");
    const collection=db.collection("url");
    
    const doc=await collection.findOne({shorturl: url});
    
    return Response.json({stats: doc.visitHistory},{status: 200});
}

export async function DELETE({params}) {
    const url=(await params).code;
    const client=await clientPromise;
    const db=client.db("XYZUrlShortner");
    const collection=db.collection("url");
    
    await collection.deleteOne({shorturl: url});
    
    return Response.json({success: true, message: "URL deleted successfully"},{status: 200});
}