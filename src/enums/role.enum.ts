export enum Roles {
    resident ='resident',
    building_admin='building_admin',
    manager='manager',
    provider='provider',
    super_admin='super_admin'
}

export const roles = [
  { title: "Resident", value: Roles.resident },
  { title: "Building Admin", value: Roles.building_admin },
  { title: "Manager", value: Roles.manager },
  { title: "Provider", value: Roles.provider },
  { title: "Super Admin", value: Roles.super_admin },
] as const;