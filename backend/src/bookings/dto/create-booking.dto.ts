import { IsString } from 'class-validator';

export class CreateBookingDto {

  @IsString()
  customerName: string;

  @IsString()
  phone: string;

  @IsString()
  service: string;

  @IsString()
  date: string;

  @IsString()
  time: string;

}