import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Please provide a vaild email' })
  @IsNotEmpty({ message: 'email is require' })
  email: string;

  @IsString({ message: 'password must be string' })
  @MinLength(6, { message: 'password must be at least 6 characters long' })
  @IsNotEmpty({ message: 'password is require' })
  password: string;
}
