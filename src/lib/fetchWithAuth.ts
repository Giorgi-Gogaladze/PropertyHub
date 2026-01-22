
let isRefreshing = false;
let refreshPromise: Promise<void> | null = null;

export async function fetchWithAuth(
    input: RequestInfo,
    init?: RequestInit,
): Promise<Response>{

    const response = await fetch( input, {
        ...init,
        credentials: 'include',
    })

    if(response.status !== 401){
        return response;
    }

    if(!isRefreshing){
        isRefreshing = true;
        refreshPromise =  fetch('/api/auth/refresh', {
            method: 'POST',
            credentials: 'include'
        })
        .then(res => {
            if(!res.ok){ 
                refreshPromise = null;
                throw new Error('refresh failed');}
        })
        refreshPromise.finally(() => {isRefreshing = false})
    }
    try {
        await refreshPromise
    } catch (error) {
        if(typeof window !== 'undefined'){
            window.location.replace('/auth');
        }
        return new Response(null, { status: 401, statusText: 'Expired' });
    }

    return fetch(input, {
        ...init,
        credentials: 'include'
    })
}