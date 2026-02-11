export type Role = 'hr' | 'manager' | 'employee';

export type EmployeeStatus = 'active' | 'on_leave' | 'inactive';

export type AttendanceStatus = 'present' | 'absent' | 'half_day' | 'leave';

export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export type LeaveType = 'casual' | 'sick' | 'earned' | 'unpaid';

export type DocumentType = 'offer_letter' | 'payslip' | 'policy' | 'id_proof' | 'other';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  managerId?: string;
  managerName?: string;
  status: EmployeeStatus;
  joinDate: string;
  phone: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: AttendanceStatus;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
}

export interface LeaveBalance {
  casual: number;
  sick: number;
  earned: number;
}

export interface Resume {
  id: string;
  candidateName: string;
  role: string;
  experience: string;
  email: string;
  phone: string;
  uploadedOn: string;
  aiScore: number;
  strengths: string[];
  concerns: string[];
  recommendation: 'strong_hire' | 'hire' | 'maybe' | 'no_hire';
}

export interface Document {
  id: string;
  name: string;
  type: DocumentType;
  uploadedBy: string;
  uploadedOn: string;
  employeeId?: string;
}
