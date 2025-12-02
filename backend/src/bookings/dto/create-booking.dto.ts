import { IsString, IsArray, IsNumber, ArrayNotEmpty, IsOptional } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  tripId: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsNumber({}, { each: true })
  seatNumbers: number[];

  @IsString()
  @IsOptional()
  passengerName?: string;

  @IsString()
  @IsOptional()
  passengerPhone?: string;
}
