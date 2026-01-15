import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(){
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json({messgae: 'unauthorized'}, {status: 401})
    }

    try {  
        const res = await fetch("https://techgazzeta.org/buildings/", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!res.ok) {
      if (res.status === 403) {
        return NextResponse.json(
          { message: "forbidden permision" },
          { status: 403 }
        );
      }

    return NextResponse.json(
        { message: "Failed to fetch buildings" },
        { status: res.status }
      );
    }
     const data = await res.json(); 
    return NextResponse.json(data);

    } catch (error) {
        return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
    }
}