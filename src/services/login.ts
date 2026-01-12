import { ILoginBody, ILoginResponse } from "@/interfaces/interface";

export async function login(loginData: ILoginBody){
    try {
        const response = await fetch('/api/login', {
        method: 'POST',
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify(loginData),
    });

    const data = await response.json();

    if(!response.ok){
        throw new Error(data?.message || 'Login failed');
    }
    return data;    
    } catch (error) {
        if(error instanceof Error){
            throw error
        }
        throw new Error('unexpected login error')
    }
}