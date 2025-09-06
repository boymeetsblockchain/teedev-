import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
} from 'class-validator';

export class AuthRegisterDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  fullname: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsBoolean()
  @IsNotEmpty()
  acceptedTermsOfUse: boolean;

  @IsString()
  @IsNotEmpty()
  @Length(6)
  password: string;
}
