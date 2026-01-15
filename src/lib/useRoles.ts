'use client'
import { useUserStore } from "@/stores/userStore";

export default function useRoles(){
    const {user} = useUserStore();

    const hasrole = (...roles: string[])=> {
        if(!user) return;
        return roles.includes(user.role);
    }
    return {user, hasrole};
}