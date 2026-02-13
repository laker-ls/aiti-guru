export type Logout = () => void;

export type LogoutProps = {
  logout: Logout;
}

export type Login = (username: string, password: string, remember: boolean) => Promise<{
  success: boolean;
  errorMessage: string;
  token: string;
}>;

export type LoginProps = {
  isAuthenticated: boolean;
  login: Login;
}
