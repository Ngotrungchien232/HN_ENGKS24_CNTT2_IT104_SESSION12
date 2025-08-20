export type Gender = "Nam" | "Nữ" | "Khác" | "N/A";

export interface User {
  id: number;
  fullName: string;
  dob: string;     // dd/mm/yyyy
  gender: Gender;
  address: string;
}
