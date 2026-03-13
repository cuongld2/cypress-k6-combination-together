import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GenreType } from './genre-type.entity';

@Injectable()
export class GenreService {
  constructor(
    @InjectRepository(GenreType)
    private genreRepository: Repository<GenreType>,
  ) {}

  findAll(): Promise<GenreType[]> {
    return this.genreRepository.find();
  }
}
