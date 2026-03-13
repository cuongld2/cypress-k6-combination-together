import { Repository } from 'typeorm';
import { Quote } from './quote.entity';
import { CreateQuoteDto } from './dto/create-quote.dto';
export declare class QuoteService {
    private quoteRepository;
    constructor(quoteRepository: Repository<Quote>);
    create(createQuoteDto: CreateQuoteDto): Promise<Quote>;
    findRandom(): Promise<Quote | null>;
    findAll(): Promise<Quote[]>;
    findOne(id: number): Promise<Quote | null>;
    remove(id: number): Promise<void>;
}
