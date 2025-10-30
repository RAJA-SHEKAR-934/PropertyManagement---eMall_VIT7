export interface Complaint {
  id: number;
  organizationId: number;
  organizationName: string;
  reportedById: number;
  reportedByName: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
}

export interface CreateComplaintRequest {
  organizationId: number;
  reportedById: number;
  title: string;
  description: string;
  status?: string;
}

export interface UpdateComplaintRequest {
  title?: string;
  description?: string;
  status?: string;
}
