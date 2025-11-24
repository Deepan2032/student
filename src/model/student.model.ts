export interface Student {
  id: number;
  name: string;
  email: string;
  age: number;
  phone_number: string;
  created_at: string;
}

export type CreateStudentDTO = Omit<Student, "id" | "created_at">;
export type UpdateStudentDTO = Partial<CreateStudentDTO>;
