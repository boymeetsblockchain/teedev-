import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthRegisterDto } from './dtos/auth-register.dto';
import { AuthLoginDto } from './dtos/auth-login.dto';
import { JwtGuard } from '../global/guards/auth.guard';
import { Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() input: AuthRegisterDto) {
    return await this.authService.register(input);
  }
  @Post('login')
  async login(@Body() input: AuthLoginDto) {
    return await this.authService.login(input);
  }

  @UseGuards(JwtGuard)
  @Get('')
  async getUser(@Req() req: Request) {
    const user = req.user;
    if (!user) {
      return null;
    }
    const { password, ...rest } = user;
    return rest;
  }
}
