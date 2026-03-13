import { IsString, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  publishedYear?: number;

  @Type(() => Number)
  @IsNumber()
  genreTypeId: number;

  @IsOptional()
  @IsString()
  description?: string;
}
