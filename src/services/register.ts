import { IRegisterResponse, IRegisterBody } from "@/interfaces/interface";

export async function register(bodyData: IRegisterBody): Promise<IRegisterResponse>{
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/iam/auth/register`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
    });
    
    const data = await response.json()

    if(!response.ok){
        throw new Error(data?.error?.message || 'Registration failed')
    }
    return data;
    } catch (error) {
        if(error instanceof Error){
            throw error
        }
        throw new Error('unexpected registration error')
    }
}