import { QuoteService } from './quote.service';
import { CreateQuoteDto } from './dto/create-quote.dto';
import { Quote } from './quote.entity';
export declare class QuoteController {
    private readonly quoteService;
    constructor(quoteService: QuoteService);
    create(createQuoteDto: CreateQuoteDto): Promise<Quote>;
    findRandom(): Promise<Quote | null>;
    findAll(): Promise<Quote[]>;
    findOne(id: string): Promise<Quote | null>;
    remove(id: string): Promise<void>;
}
