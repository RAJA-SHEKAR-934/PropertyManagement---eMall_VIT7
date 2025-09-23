export type RoleCode = 'ADMIN' | 'MARKETING_STAFF' | 'SPACE_OWNER';

export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  status: 'ACTIVE' | 'INVITED' | 'SUSPENDED';
  roles: RoleCode[];
  organizationId?: number;
  organizationName?: string;
}
