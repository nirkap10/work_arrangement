export type Day = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
export type ShiftType = 'morning' | 'evening';

export interface Shift {
  id: number;
  day: Day;
  type: ShiftType;
}

export interface EmployeeConstraints {
  employeeId: string;
  name: string;
  maxShiftsPerWeek?: number;
  minShiftsPerWeek?: number;
  unavailableShifts: number[];
}

export interface ScheduleRequest {
  weekStartDate: string;
  employees: EmployeeConstraints[];
}

export interface ShiftAssignment {
  shiftId: number;
  day: Day;
  type: ShiftType;
  employees: string[];
}

export interface WorkArrangement {
  weekStartDate: string;
  shifts: ShiftAssignment[];
}