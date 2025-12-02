import { IsString, IsDateString, IsNumber, IsArray, IsOptional } from 'class-validator';

export class CreateTripDto {
  @IsString()
  routeId: string;

  @IsString()
  busId: string;

  @IsString()
  companyId: string;

  @IsDateString()
  date: string;

  @IsString()
  departureTime: string; // e.g., "06:30"

  @IsNumber()
  price: number;

  @IsArray()
  @IsOptional()
  features?: string[];
}
