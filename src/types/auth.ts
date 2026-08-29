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
}

export interface LoginResult {
  user: User;
}

export interface RegisterResult {
  user: User;
  message: string;
  warning?: string;
}

export interface SetPasswordInput {
  uid: string;
  token: string;
  password: string;
  password_confirm: string;
}

export interface SetPasswordResult {
  user: User;
  message: string;
}

export interface UpdateProfileInput {
  full_name: string;
  phone_number: string;
}

export interface ChangePasswordInput {
  current_password: string;
  new_password: string;
}

export interface ChangePasswordResult {
  message: string;
}

export interface UploadAvatarResult {
  user: User;
  message: string;
}

export interface DeleteAccountResult {
  message: string;
}