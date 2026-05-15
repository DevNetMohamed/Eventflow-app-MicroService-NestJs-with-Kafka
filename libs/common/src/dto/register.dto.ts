import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Please provide a vaild email' })
  @IsNotEmpty({ message: 'email is require' })
  email: string;

  @IsString({ message: 'password must be string' })
  @MinLength(6, { message: 'password must be at least 6 characters long' })
  @IsNotEmpty({ message: 'password is require' })
  password: string;
  
  @IsString({ message: 'name must be string' })
  @IsNotEmpty({ message: 'name is require' })
  name: string;
}
