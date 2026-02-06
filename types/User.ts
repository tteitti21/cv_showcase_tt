import type { TimeStamped } from './Util';

export interface UserData extends TimeStamped {
  anonymousKey: string;
  organizationId?: number;
  suborganizationId?: number;
  organization?: name;
  suborganization?: name;
  lastActive?: string;
}

export interface OrganizationData {
  name: string;
  orgID: number | null;
  subOrgId: number | null;
}

interface name {
  name: string;
}

export interface OrganizationType {
  anonymousKey?: string | null;
  registrationCode: string | null;
}
