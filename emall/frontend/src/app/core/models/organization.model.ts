export interface Organization {
  id: number;
  name: string;
  code: string;
  description?: string;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  address?: OrganizationAddress;
}

export interface OrganizationAddress {
  id: number;
  line1: string;
  line2?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
}
