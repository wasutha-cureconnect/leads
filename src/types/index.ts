export interface ClinicData {
  name: string;
  branch: string;
  expired: string;
}

export interface Lead {
  id: number;
  fullName: string;
  phone: string;
  interest: string;
  channel: string;
  lineId: string;
  admin: string;
  branch: string;
  status: string;
  appointmentDate: string;
  callStatus: string;
  appointmentStatus: string;
  createdDate: string;
  notes: string;
}

export interface LeadFormData {
  fullName: string;
  phone: string;
  interest: string;
  channel: string;
  lineId: string;
  admin: string;
  branch: string;
  status: string;
  appointmentDate: string;
  callStatus: string;
  appointmentStatus: string;
  notes: string;
}