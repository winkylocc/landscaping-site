import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
  try{
    const payload = await req.json();
    if(!payload?.name || !payload?.phone){
      return NextResponse.json({ok:false, error:"Missing required fields"}, { status: 400 });
    }
    console.log("New quote request:", payload);
    return NextResponse.json({ok:true});
  } catch (e){
    return NextResponse.json({ok:false}, { status: 500 });
  }
}
