import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateEventDto {
  @IsString({ message: 'title must be string' })
  @IsNotEmpty({ message: 'title is required' })
  @MaxLength(255)
  title?: string;

  @IsString({ message: 'Description must be string' })
  @IsOptional()
  description?: string;

  @IsDateString({}, { message: 'Data must be a vaild date string' })
  @IsNotEmpty({ message: 'date is required' })
  date?: string;

  @IsString({ message: 'location must be a string' })
  @IsNotEmpty({ message: 'location is required' })
  @MaxLength(255)
  location?: string;

  @IsInt({ message: 'capacity must be a number' })
  @Min(1, { message: 'capacity must be a least 1' })
  capacity?: number;

  @IsInt()
  @Min(0, { message: 'peice must be a least 0' })
  @IsOptional()
  price?: number;
}
