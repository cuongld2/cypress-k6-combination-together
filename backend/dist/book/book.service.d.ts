import { Repository } from 'typeorm';
import { Book } from './book.entity';
export declare class BookService {
    private bookRepository;
    constructor(bookRepository: Repository<Book>);
    findAll(): Promise<Book[]>;
    findOne(id: number): Promise<Book | null>;
    create(book: Partial<Book>): Promise<Book>;
    update(id: number, book: Partial<Book>): Promise<Book | null>;
    remove(id: number): Promise<void>;
}
