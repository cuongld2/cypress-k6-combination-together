"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuoteService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const quote_entity_1 = require("./quote.entity");
let QuoteService = class QuoteService {
    quoteRepository;
    constructor(quoteRepository) {
        this.quoteRepository = quoteRepository;
    }
    async create(createQuoteDto) {
        const quote = this.quoteRepository.create(createQuoteDto);
        return await this.quoteRepository.save(quote);
    }
    async findRandom() {
        const quotes = await this.quoteRepository.find();
        if (quotes.length === 0) {
            return null;
        }
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const quote = quotes[randomIndex];
        return {
            ...quote,
            author: quote.author || 'Unknown Author',
        };
    }
    async findAll() {
        return await this.quoteRepository.find();
    }
    async findOne(id) {
        return await this.quoteRepository.findOne({ where: { id } });
    }
    async remove(id) {
        await this.quoteRepository.delete(id);
    }
};
exports.QuoteService = QuoteService;
exports.QuoteService = QuoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(quote_entity_1.Quote)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], QuoteService);
//# sourceMappingURL=quote.service.js.map