export enum Roles {
    resident ='resident',
    building_admin='building_admin',
    manager='manager',
    provider='provider',
    super_admin='super_admin'
}
export enum Status {
  pending='pending',
  verified='verified',
  rejected='rejected',
}

export enum RoleInBuilding {
  building_admin='building_admin',
  resident ='resident',
}


export const roles = [
  { title: "Resident", value: Roles.resident },
  { title: "Building Admin", value: Roles.building_admin },
  { title: "Manager", value: Roles.manager },
  { title: "Provider", value: Roles.provider },
  { title: "Super Admin", value: Roles.super_admin },
] as const;

export const membershipRoles =[
  { title: "Resident", value: RoleInBuilding.resident },
  { title: "Building Admin", value: RoleInBuilding.building_admin },
]

export const statusValues = [
  {title: "Pending", value: Status.pending },
  {title: "Verified", value: Status.verified },
  {title: "Rejected", value: Status.rejected },
]


