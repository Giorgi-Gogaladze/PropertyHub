import { User } from "@/stores/userStore";

export async function userProfile() {
    try {
        const res = await fetch('/api/auth/profile',{
            credentials: 'include',
        });
        if (!res.ok) return null;
        const user: User = await res.json();
        return user;
    } catch (error) {
        return null;
    }
}