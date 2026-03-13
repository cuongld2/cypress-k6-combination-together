import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { GenreType } from '../genre/genre-type.entity';

@Entity()
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column({ nullable: true })
  publishedYear: number;

  @ManyToOne(() => GenreType, (genreType) => genreType.books, { nullable: true })
  genreType: GenreType;

  @Column({ type: 'text', nullable: true })
  description: string;
}
