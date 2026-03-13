import { Controller, Get, HttpException, HttpStatus } from '@nestjs/common';
import { GenreService } from './genre.service';

@Controller('genres')
export class GenreController {
  constructor(private readonly genreService: GenreService) {}

  @Get()
  findAll() {
    const genreError = process.env.GENRE_ERROR?.toLowerCase() === 'true';
    if (genreError) {
      throw new HttpException('Genre error simulation', HttpStatus.BAD_REQUEST);
    }
    return this.genreService.findAll();
  }
}
