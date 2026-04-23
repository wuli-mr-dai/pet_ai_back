import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private configService: NestConfigService) {}

  get(key: string, defaultValue?: unknown): unknown {
    return this.configService.get(key as string, { infer: true }) ?? defaultValue;
  }

  getString(key: string, defaultValue = ''): string {
    return (this.configService.get(key, { infer: true }) as string) ?? defaultValue;
  }

  getNumber(key: string, defaultValue = 0): number {
    return (this.configService.get(key, { infer: true }) as number) ?? defaultValue;
  }

  getBoolean(key: string, defaultValue = false): boolean {
    return (this.configService.get(key, { infer: true }) as boolean) ?? defaultValue;
  }

  get port(): number {
    return this.getNumber('PORT', 3000);
  }

  get nodeEnv(): string {
    return this.getString('NODE_ENV', 'development');
  }

  get dbHost(): string {
    return this.getString('DB_HOST', 'localhost');
  }

  get dbPort(): number {
    return this.getNumber('DB_PORT', 3306);
  }

  get dbUsername(): string {
    return this.getString('DB_USERNAME', 'root');
  }

  get dbPassword(): string {
    return this.getString('DB_PASSWORD', '');
  }

  get dbDatabase(): string {
    return this.getString('DB_DATABASE', 'exotic_pet_db');
  }

  get jwtSecret(): string {
    return this.getString('JWT_SECRET', 'default-secret');
  }

  get jwtExpiresIn(): string {
    return this.getString('JWT_EXPIRES_IN', '7d');
  }

  get aiApiKey(): string {
    return this.getString('AI_API_KEY', '');
  }

  get aiBaseUrl(): string {
    return this.getString('AI_BASE_URL', 'https://api.openai.com/v1');
  }

  get aiModel(): string {
    return this.getString('AI_MODEL', 'gpt-4o-mini');
  }

  get corsOrigin(): string {
    return this.getString('CORS_ORIGIN', 'http://localhost:5173');
  }

  get dbSynchronize(): boolean {
    return this.getBoolean('DB_SYNCHRONIZE', true);
  }

  get dbLogging(): boolean {
    return this.getBoolean('DB_LOGGING', false);
  }
}
