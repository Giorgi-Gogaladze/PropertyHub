import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    const cookieStore =  await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json({message: 'unaithorized'}, {status: 401})
    }
    try {
        const res = await fetch("https://techgazzeta.org/iam/me", {
            headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
      },
    });

     if (!res.ok) {
      return NextResponse.json(
        { message: "Failed to fetch user" },
        { status: res.status }
      );
    }

    const user = await res.json();
    return NextResponse.json(user);
    } catch (error) {
        return NextResponse.json(
            {message: 'server error'},
            {status: 500}
        )
    }
}