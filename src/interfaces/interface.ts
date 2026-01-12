import { Roles } from "@/enums/role.enum";
export interface IRegisterBody {
    email: string;
    password: string;
    role: Roles;
}

export interface IRegisterResponse {
    user: {
        id: string,
        email: string;
        role: Roles;
        creatdAt: string;
    },
    accessToken: string;
    refreshToken: string;
}