import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import * as path from 'path';
import { ThrottlerBehindProxyGuard } from './common/guards/throttler-behind-proxy.guard';
import { AppConfigModule } from './config/config.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { PetsModule } from './modules/pets/pets.module';
import { HealthModule } from './modules/health/health.module';
import { DietModule } from './modules/diet/diet.module';
import { EnvironmentModule } from './modules/environment/environment.module';
import { AiModule } from './modules/ai/ai.module';
import { NotificationsModule } from './modules/notifications/notifications.module';

const envFilePath = path.resolve(process.cwd(), '.env');

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: envFilePath,
      cache: false,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbType = configService.get<string>('DB_TYPE', 'mysql');
        const dbHost = configService.get<string>('DB_HOST', 'localhost');
        const dbPort = configService.get<number>('DB_PORT', 3306);
        const dbUsername = configService.get<string>('DB_USERNAME', 'root');
        const dbPassword = configService.get<string>('DB_PASSWORD', '');
        const dbDatabase = configService.get<string>('DB_DATABASE', 'exotic_pet_db');

        return {
          type: dbType as 'mysql',
          host: dbHost,
          port: dbPort,
          username: dbUsername,
          password: dbPassword,
          database: dbDatabase,
          entities: [],
          synchronize: configService.get<boolean>('DB_SYNCHRONIZE', true),
          logging: configService.get<boolean>('DB_LOGGING', false),
          autoLoadEntities: true,
          timezone: '+08:00',
          charset: 'utf8mb4',
          connectTimeout: 30000,
          extra: {
            connectionLimit: 10,
            waitForConnections: true,
            queueLimit: 0,
          },
        };
      },
    }),

    ScheduleModule.forRoot(),

    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 60000,
        limit: 60,
      },
      {
        name: 'long',
        ttl: 600000,
        limit: 100,
      },
    ]),

    AppConfigModule,

    AuthModule,
    UsersModule,
    PetsModule,
    HealthModule,
    DietModule,
    EnvironmentModule,
    AiModule,
    NotificationsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerBehindProxyGuard,
    },
  ],
})
export class AppModule {}
