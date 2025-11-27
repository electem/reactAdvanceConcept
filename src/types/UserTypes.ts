// src/types/UserTypes.ts
import type { User } from "../store/useUserStore";

// Only allow editing "name" and "role"
export type UserEditableFields = Pick<User, "name" | "role">;

// Everything except ID (cannot edit ID)
export type UserUpdatePayload = Omit<User, "id">;

// Partial update allowed for any field
export type UserPartialUpdate = Partial<User>;
