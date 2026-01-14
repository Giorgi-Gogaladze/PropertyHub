export async function handleLogout() {
        await fetch('/api/auth/logout', {
            method: 'POST',
            credentials: "include",
        });

        window.location.href = '/auth'
}