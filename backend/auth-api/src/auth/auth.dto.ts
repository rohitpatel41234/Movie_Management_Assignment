export class SignupDto {
  name: string;
  email: string;
  password: string;
}

export class LoginDto {
  email: string;
  password: string;
}

export class AuthResponseDto {
  id: string;
  email: string;
  name: string;
  token: string;
}
