import { Repository } from 'typeorm';
import { GenreType } from './genre-type.entity';
export declare class GenreService {
    private genreRepository;
    constructor(genreRepository: Repository<GenreType>);
    findAll(): Promise<GenreType[]>;
}
