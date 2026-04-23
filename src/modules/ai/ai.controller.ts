import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AiService } from './ai.service';
import { CreateConversationDto, SendMessageDto } from './dto/ai.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { User } from '../../entities/user.entity';

@ApiTags('AI')
@ApiBearerAuth('JWT-auth')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('conversations')
  @ApiOperation({ summary: 'Create a new AI conversation' })
  createConversation(
    @CurrentUser() user: User,
    @Body() dto: CreateConversationDto,
  ) {
    return this.aiService.createConversation(user.id, dto);
  }

  @Get('conversations')
  @ApiOperation({ summary: 'Get all conversations for current user' })
  getConversations(@CurrentUser() user: User) {
    return this.aiService.getConversations(user.id);
  }

  @Post('chat')
  @ApiOperation({ summary: 'Send a message to AI assistant' })
  sendMessage(@CurrentUser() user: User, @Body() dto: SendMessageDto) {
    return this.aiService.sendMessage(user.id, dto);
  }
}
