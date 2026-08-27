/**
 * Mirrors the Django `users.User` model (GemVault/users/models.py).
 * Keep in sync with the backend serializers when those are defined.
 */
export interface User {
  id: string;
  email: string;
  full_name: string;
  phone_number: string;
  profile_image: string | null;
  is_email_verified: boolean;
  is_active: boolean;
  date_joined: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  full_name: string;
  email: string;
  phone_number: string;
  password: string;
}

export interface LoginResult {
  user: User;
}

export interface RegisterResult {
  user: User;
}