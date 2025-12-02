import { IsString, IsNumber, IsEnum, IsArray, IsOptional } from 'class-validator';

export class CreateBusDto {
  @IsString()
  companyId: string;

  @IsString()
  plateNumber: string;

  @IsNumber()
  seats: number;

  @IsEnum(['VIP', 'STANDARD', 'ECONOMY'])
  type: 'VIP' | 'STANDARD' | 'ECONOMY';
  
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];
}
