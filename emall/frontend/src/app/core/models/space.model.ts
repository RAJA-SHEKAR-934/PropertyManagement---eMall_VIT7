export interface SpaceType {
  id: number;
  name: string;
  description?: string;
}

export interface BusinessSpace {
  id: number;
  name: string;
  spaceTypeId: number;
  spaceTypeName: string;
  organizationId: number;
  organizationName: string;
  floorAreaSqft: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE';
}

export interface CreateSpaceRequest {
  name: string;
  spaceTypeId: number;
  organizationId: number;
  floorAreaSqft: number;
  status?: string;
}

export interface UpdateSpaceRequest {
  name?: string;
  spaceTypeId?: number;
  organizationId?: number;
  floorAreaSqft?: number;
  status?: string;
}
