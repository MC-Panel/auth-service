import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {

  @IsEmail()
  @MinLength(8)
  email: string;

  @IsString()
  @MinLength(6)
  username: string;

  @IsString()
  @MinLength(8)
  password: string
}
