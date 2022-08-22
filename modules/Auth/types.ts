export interface RegisterResponse {
  register: AuthResponse;
}

export interface LoginResponse {
  login: AuthResponse;
}

export interface UserId {
  getCurrentUserId: string;
}

export interface CurrentUserId {
  getCurrentUser: {
    userProfile: {
      id: string;
    };
  };
}

interface AuthResponse {
  apiToken: {
    accessToken: string;
    userId: string;
  };
}
