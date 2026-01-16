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

export interface ILoginBody {
    email: string;
    password: string;
}

export interface IBuilding {
    id?: string;
    name?: string;
    address?: string;
    createdAt?: string;
}
export interface ICreateBuildingBody {
    name: string;
    address: string;
}

export interface IBuildingUnit {
    id?: string;
    buildingId?: string;
    unitNumber?: string;
    floor?: number;
    createdAt?: string;
}
