import { Inject, Injectable, Logger } from '@nestjs/common'
import Redlock, { Lock } from 'redlock'

@Injectable()
export class RedlockService {
  private readonly logger = new Logger(RedlockService.name)
  constructor(@Inject('REDLOCK') private redlock: Redlock) {}

  public async lock(key: string, ttl: number = 4000): Promise<Lock> {
    try {
      const lock = await this.redlock.acquire([key], ttl)
      return lock
    } catch (err) {
      this.logger.error('Failed to acquire lock', err)
    }
  }

  public async unlock(lock: Lock) {
    await lock.release()
  }
}
