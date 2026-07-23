import api from '@/lib/axios';
import type { Employee, Attendance, Salary, PaginatedResponse } from '@/types';

export const employeeApi = {
  getEmployees: (params?: Record<string, string>) =>
    api.get<PaginatedResponse<Employee>>('/admin/employees', { params }).then((r) => r.data),

  getEmployeeById: (id: string) =>
    api.get<Employee>(`/admin/employees/${id}`).then((r) => r.data),

  createEmployee: (data: Partial<Employee>) =>
    api.post<Employee>('/admin/employees', data).then((r) => r.data),

  updateEmployee: (id: string, data: Partial<Employee>) =>
    api.put<Employee>(`/admin/employees/${id}`, data).then((r) => r.data),

  deleteEmployee: (id: string) =>
    api.delete(`/admin/employees/${id}`).then((r) => r.data),

  getAttendance: (params?: Record<string, string>) =>
    api.get<PaginatedResponse<Attendance>>('/admin/attendance', { params }).then((r) => r.data),

  markAttendance: (data: Partial<Attendance>) =>
    api.post<Attendance>('/admin/attendance', data).then((r) => r.data),

  getSalary: (params?: Record<string, string>) =>
    api.get<PaginatedResponse<Salary>>('/admin/salaries', { params }).then((r) => r.data),

  paySalary: (id: string) =>
    api.post<Salary>(`/admin/salaries/${id}/pay`).then((r) => r.data),
};
