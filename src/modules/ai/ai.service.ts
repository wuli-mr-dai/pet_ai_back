import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { AiConversation } from '../../entities/ai-conversation.entity';
import { AiMessage, MessageRole } from '../../entities/ai-message.entity';
import { CreateConversationDto, SendMessageDto } from './dto/ai.dto';
import { AI_MODEL_TEMPERATURE, AI_MAX_TOKENS } from '../../shared/constants';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly model: string;

  constructor(
    @InjectRepository(AiConversation)
    private conversationRepo: Repository<AiConversation>,
    @InjectRepository(AiMessage)
    private messageRepo: Repository<AiMessage>,
    private configService: ConfigService,
  ) {
    this.apiKey = this.configService.get<string>('AI_API_KEY', '');
    this.baseUrl = this.configService.get<string>('AI_BASE_URL', 'https://api.openai.com/v1');
    this.model = this.configService.get<string>('AI_MODEL', 'gpt-4o-mini');
  }

  async createConversation(userId: string, dto: CreateConversationDto) {
    const conversation = this.conversationRepo.create({ ...dto, userId });
    return this.conversationRepo.save(conversation);
  }

  async getConversations(userId: string) {
    const where: FindOptionsWhere<AiConversation> = { userId } as FindOptionsWhere<AiConversation>;
    return this.conversationRepo.find({
      where,
      order: { lastMessageAt: 'DESC' } as any,
    });
  }

  async sendMessage(userId: string, dto: SendMessageDto) {
    if (!this.apiKey) {
      throw new BadRequestException('AI service not configured. Please set AI_API_KEY.');
    }

    let conversation: AiConversation | null = null;
    if (dto.conversationId) {
      const where: FindOptionsWhere<AiConversation> = {
        id: dto.conversationId,
        userId,
      } as FindOptionsWhere<AiConversation>;
      conversation = await this.conversationRepo.findOne({ where });
    }

    if (!conversation) {
      conversation = await this.createConversation(userId, {
        title: dto.content.substring(0, 50),
        userId,
      });
    }

    const userMessage = this.messageRepo.create({
      conversationId: conversation.id,
      role: MessageRole.USER,
      content: dto.content,
    });
    await this.messageRepo.save(userMessage);

    const systemPrompt = this.buildSystemPrompt();

    try {
      const response = await axios.post(
        `${this.baseUrl}/chat/completions`,
        {
          model: this.model,
          messages: [
            { role: 'system', content: systemPrompt },
            ...(await this.buildMessages(conversation.id)),
          ],
          temperature: AI_MODEL_TEMPERATURE,
          max_tokens: AI_MAX_TOKENS,
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000,
        },
      );

      const assistantContent = response.data.choices[0].message.content;

      const assistantMessage = this.messageRepo.create({
        conversationId: conversation.id,
        role: MessageRole.ASSISTANT,
        content: assistantContent,
      });
      await this.messageRepo.save(assistantMessage);

      conversation.messageCount += 2;
      conversation.lastMessageAt = new Date();
      await this.conversationRepo.save(conversation);

      return { conversationId: conversation.id, reply: assistantContent };
    } catch (error) {
      this.logger.error('AI service error:', error?.response?.data || error.message);
      throw new BadRequestException('AI service request failed.');
    }
  }

  private buildSystemPrompt(): string {
    return `You are an expert exotic pet care assistant. You specialize in providing professional advice for:
- Reptiles (geckos, bearded dragons, corn snakes, tortoises, etc.)
- Amphibians (frogs, salamanders, axolotls, etc.)
- Small mammals (hamsters, guinea pigs, chinchillas, ferrets, etc.)
- Birds (parakeets, finches, parrots, etc.)
- Arthropods (tarantulas, ants, mantises, etc.)
- Aquatic pets (ornamental fish, shrimp, snails, etc.)

You provide advice on:
1. Health monitoring and disease prevention
2. Diet and nutrition management
3. Environment setup (temperature, humidity, UV lighting, etc.)
4. Behavioral analysis and enrichment
5. Breeding guidance
6. First aid and emergency care

IMPORTANT: Always remind users to consult a certified exotic veterinarian for serious health concerns.
Always consider the specific species' natural habitat and behaviors when giving advice.
Respond in Chinese (Simplified) by default.`;
  }

  private async buildMessages(conversationId: string) {
    const where: FindOptionsWhere<AiMessage> = { conversationId } as FindOptionsWhere<AiMessage>;
    const history = await this.messageRepo.find({
      where,
      order: { createdAt: 'ASC' } as any,
      take: 10,
    });
    return history.map((msg) => ({
      role: msg.role === MessageRole.USER ? 'user' : 'assistant',
      content: msg.content,
    }));
  }
}
