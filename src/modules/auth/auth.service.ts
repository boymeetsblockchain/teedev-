import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../global/prisma/prisma.service';
import { CONFIGS } from 'src/configs';
import * as ms from 'ms';
import { UserRole } from 'generated/prisma';
import { AuthUtilService } from './auth.util.service';
import { generateRandomString } from '../global/util/text';
import { AuthRegisterDto } from './dtos/auth-register.dto';
import { AuthLoginDto } from './dtos/auth-login.dto';
import { isEmail } from 'class-validator';

@Injectable()
export class AuthService {
  constructor(
    private readonly prismaClient: PrismaService,
    private readonly authUtil: AuthUtilService,
  ) {}

  private _generateAuthTokenPairs(userId: string, role: UserRole) {
    const __access = this.authUtil.generateJwtToken(
      { type: 'access', userId, role },
      ms(`${CONFIGS.ACCESS_TOKEN_LIFETIME_MINS}m`) / 1000,
    );

    const refreshReference = generateRandomString('alphanumeric', 10);

    const __refresh = this.authUtil.generateJwtToken(
      { type: 'refresh', userId, reference: refreshReference, role },
      ms(`${CONFIGS.REFRESH_TOKEN_LIFETIME_DAYS}d`) / 1000,
    );

    return {
      __access,
      __refresh,
    };
  }

  async register(input: AuthRegisterDto) {
    const _isUserExist = await this.prismaClient.user.findFirst({
      where: {
        OR: [{ email: input.email }, { username: input.username }],
      },
    });

    // check if user exist
    if (_isUserExist) throw new BadRequestException('User already exist ');

    // hash password

    const hashedPassword = await this.authUtil.hashPassword(input.password);

    // create new user
    const _newUser = await this.prismaClient.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
        username: input.username,
        fullname: input.fullname,
      },
    });

    // generate jwt tokens

    const { __access, __refresh } = this._generateAuthTokenPairs(
      _newUser.id,
      'user',
    );

    // return messages and token

    return {
      message: 'User Successfully Registered',
      __access,
      __refresh,
    };
  }

  //   login with either email or password

  async login(input: AuthLoginDto) {
    let user = await this.prismaClient.user.findUnique({
      where: {
        email: input.identifier.toLowerCase(),
      },
    });

    if (!user && isEmail(input.identifier)) {
      throw new BadRequestException('Incorrect email/phone number or password');
    }

    if (!user) {
      user = await this.prismaClient.user.findUnique({
        where: {
          username: input.identifier.toLowerCase(),
        },
      });
    }

    if (!user) {
      throw new BadRequestException(
        'Unable to process request, invalid payload, please try again',
      );
    }

    // Generate tokens
    const { __access, __refresh } = this._generateAuthTokenPairs(
      user.id,
      user.role,
    );

    const { password, ...userWithoutPassword } = user;
    // void the password
    void password;

    return {
      __access,
      __refresh,
      user: userWithoutPassword,
    };
  }
}
