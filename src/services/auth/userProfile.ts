import { User } from "@/stores/userStore";

export async function userProfile() {
    try {
        const res = await fetch('/api/auth/profile',{
            credentials: 'include',
        });
        if (!res.ok){
            throw new Error("user profile fetch failed");
        };
        const user: User = await res.json();
        return user;
    } catch (error) {
        return null;
    }
}
