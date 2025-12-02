import { IsString, IsOptional } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  name: string;

  @IsString()
  contactPhone: string;

  @IsString()
  @IsOptional()
  logoUrl?: string;
}
