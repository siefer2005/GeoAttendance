export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Student' | 'Teacher';
  department?: string;
}

export interface Class {
  id: string;
  name: string;
  time: string;
  room: string;
  students: number;
  teacherId: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  classId: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  status: 'Present' | 'Absent' | 'Late';
  timestamp: Date;
  location: {
    latitude: number;
    longitude: number;
    accuracy?: number;
  };
  markedBy: string; // teacher ID
}

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: Date;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: Date;
  read: boolean;
} 