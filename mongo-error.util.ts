import { ConflictException } from '@nestjs/common';

export function handleMongoError(error: any): never {
  if (error?.code === 11000) {
    throw new ConflictException('A record with this unique value already exists.');
  }
  throw error;
}
