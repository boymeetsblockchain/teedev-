import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthRegisterDto } from './dtos/auth-register.dto';
import { AuthLoginDto } from './dtos/auth-login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(input: AuthRegisterDto) {
    return await this.authService.register(input);
  }
  @Post('login')
  async login(input: AuthLoginDto) {
    return await this.authService.login(input);
  }
}
