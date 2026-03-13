import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BookController {
    private readonly bookService;
    constructor(bookService: BookService);
    create(createBookDto: CreateBookDto): Promise<import("./book.entity").Book>;
    findAll(): Promise<import("./book.entity").Book[]>;
    findOne(id: number): Promise<import("./book.entity").Book | null>;
    update(id: number, updateBookDto: UpdateBookDto): Promise<import("./book.entity").Book | null>;
    remove(id: number): Promise<void>;
}
