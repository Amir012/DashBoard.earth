export interface RegisterResponse {
  register: AuthResponse;
}

export interface LoginResponse {
  login: AuthResponse;
  socialSignon: any;
  registerSocial: any;
  forgotPassword: any;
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
