import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Notification } from '../../entities/notification.entity';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private notificationRepository: Repository<Notification>,
  ) {}

  async create(dto: CreateNotificationDto): Promise<Notification> {
    const notification = this.notificationRepository.create(dto);
    return this.notificationRepository.save(notification);
  }

  async findByUser(userId: string): Promise<Notification[]> {
    const where: FindOptionsWhere<Notification> = { userId } as FindOptionsWhere<Notification>;
    return this.notificationRepository.find({
      where,
      order: { createdAt: 'DESC' } as any,
    });
  }

  async markAsRead(id: string): Promise<Notification> {
    const where: FindOptionsWhere<Notification> = { id } as FindOptionsWhere<Notification>;
    const notification = await this.notificationRepository.findOne({ where });
    if (!notification) {
      throw new NotFoundException(`Notification with ID ${id} not found`);
    }
    notification.isRead = true;
    notification.readAt = new Date();
    return this.notificationRepository.save(notification);
  }

  async getUnreadCount(userId: string): Promise<number> {
    const where: FindOptionsWhere<Notification> = { userId, isRead: false } as FindOptionsWhere<Notification>;
    return this.notificationRepository.count({ where });
  }
}
