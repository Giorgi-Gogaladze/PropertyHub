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

export interface IPendingMembership {
  id: string;
  buildingId: string;
  unitId: string;
  userId: string;
  status: 'pending' | 'verified' | 'rejected';
  roleInBuilding?: 'resident' | 'admin';
  createdAt?: string;
  verifiedAt?: string | null;
}
export interface IPendingMembershipsResponse {
    memberships: IPendingMembership[]
}

export interface ICreatePost {
    title: string;
    content: string;
}

export interface Iposts {
  id: string;
  buildingId: string;
  userId: string;
  title: string;
  content: string;
  status: 'active' | 'inactive' | 'archived';
  createdAt: string; 
  updatedAt: string; 
}

export interface ITicketData {
    title: string;
    description: string;
    category: 'maintenance' | 'repair' | 'complaint' | 'other';
    priority: 'low' | 'medium' | 'high' | 'urgent';
}


export interface ITicketResp {
  id: string;
  buildingId: string;
  unitId: string;
  createdByUserId: string;
  title: string;
  description: string;
  category: 'maintenance' | 'repair' | 'complaint' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: string; 
  assignedToUserId: string | null;
  createdAt: string; 
  updatedAt: string; 
}

export interface INotification {
    id: string;
    userId: string;
    type: string;
    title: string;
    body: string;
    data: any;
    readAt: string | null;
    createdAt: string;
}

export interface INotificationsResp {
    notifications: INotification[];
    pagination: {
        limit: number;
        offset: number;
        total: number;
    };
}

export interface IAccessData {
    visitorName: string;
    validFrom: string;
    validTo: string;
}

export interface IAccessStatus {
    status: 'active'| 'used' | 'revoked'
}