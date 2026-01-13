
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
        refreshPromise =  fetch('/api/refresh', {
            method: 'POST',
            credentials: 'include'
        })
        .then(res => {
            if(!res.ok) throw new Error('refresh failed');
        })
        refreshPromise.finally(() => {isRefreshing = false})
    }
    try {
        await refreshPromise
    } catch (error) {
        window.location.href ='/auth'
        throw new Error('session expired')
    }

    return fetch(input, {
        ...init,
        credentials: 'include'
    })
}