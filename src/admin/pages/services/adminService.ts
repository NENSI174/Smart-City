// src/admin/services/adminService.ts

export interface AdminCredentials {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  success: boolean;
  message?: string;
  token?: string;
}

// Mock login service (replace with real API later)
export const adminLogin = async (
  credentials: AdminCredentials
): Promise<AdminLoginResponse> => {
  // simulate network delay
  await new Promise((res) => setTimeout(res, 500));

  if (credentials.email === "admin@example.com" && credentials.password === "admin123") {
    return { success: true, token: "mock-admin-token-123" };
  }

  return { success: false, message: "Invalid email or password" };
};
