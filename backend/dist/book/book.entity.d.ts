import { GenreType } from '../genre/genre-type.entity';
export declare class Book {
    id: number;
    title: string;
    author: string;
    publishedYear: number;
    genreType: GenreType;
    description: string;
}
