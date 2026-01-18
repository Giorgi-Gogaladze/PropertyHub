import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
    ) {

    const {id} = await params;
    const buildingId = id;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json({message: 'unauthorized'}, {status: 401});
    }

    try {
        const res = await fetch(`https://techgazzeta.org/buildings/${buildingId}/units`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            }, 
        });

       if (res.status === 403) {
      return NextResponse.json({ message: "forbidden" }, { status: 403 });
    }

    if (res.status === 404) {
      return NextResponse.json({ message: "units not found" }, { status: 404 });
    }

    if (!res.ok) {
      return NextResponse.json(
        { message: "failed to fetch building units" },
        { status: res.status }
      );
    }
    const data = await res.json()
    return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 })
    }
}


export async function POST(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
) {
    const {id: buildingId} = await params;

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {   
    return NextResponse.json({ message: "unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
        {message: 'invalid data'},
        {status: 400}
    )
  }

  if (!Array.isArray(body?.units)) {
    return NextResponse.json(
      { message: "units must be an array" },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(`https://techgazzeta.org/buildings/${buildingId}/units`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(body),
    });

    if (res.status === 403) {
      return NextResponse.json({ message: "forbidden" }, { status: 403 });
    };

    if (!res.ok) {
      const errorText = await res.text();
      return NextResponse.json(
        { message: "failed to create units", details: errorText },
        { status: res.status }
      );
    }
    const data = await res.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "server error" }, { status: 500 });
  }
    
}