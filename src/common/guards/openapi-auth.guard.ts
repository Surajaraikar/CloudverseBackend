import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Password } from '@utils'
@Injectable()
export class OpenApiAuthGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest()
    const headers = req.headers

    if (!headers || !headers['api-key']) {
      throw new UnauthorizedException()
    }

    const orgId = req.body?.orgId
    const recomendationApiKey =
      await this.prisma.recommendationApiKey.findFirst({
        where: { orgId },
      })

    if (!recomendationApiKey) {
      throw new UnauthorizedException()
    }
    const comparePassword = await Password.comparePassword(
      headers['api-key'],
      recomendationApiKey.apiKey,
    )
    if (!comparePassword) {
      throw new UnauthorizedException()
    }
    return true
  }
}
