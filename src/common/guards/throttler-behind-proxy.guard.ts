import { Injectable } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerException } from '@nestjs/throttler';
import { ExecutionContext } from '@nestjs/common';

@Injectable()
export class ThrottlerBehindProxyGuard extends ThrottlerGuard {
  protected async throwThrottlingException(
    context: ExecutionContext,
  ): Promise<void> {
    throw new ThrottlerException('Too many requests, please try again later.');
  }

  protected getTracker(req: Record<string, unknown>): Promise<string> {
    const forwarded = req['headers'] as Record<string, string>;
    const xForwardedFor = forwarded?.['x-forwarded-for'];
    if (xForwardedFor) {
      return Promise.resolve(xForwardedFor.split(',')[0].trim());
    }
    return Promise.resolve(forwarded?.['x-real-ip'] || 'unknown');
  }
}
