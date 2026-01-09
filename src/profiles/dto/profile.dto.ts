import { IsString, MinLength } from 'class-validator';
export class ProfileDto {
  @IsString()
  @MinLength(3)
  name: string;

  @IsString()
  description: string;
}
