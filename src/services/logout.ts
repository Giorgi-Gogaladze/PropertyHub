export async function handleLogout() {
        await fetch('/api/logout', {
            method: 'POST',
            credentials: "include",
        });

        window.location.href = '/auth'
}