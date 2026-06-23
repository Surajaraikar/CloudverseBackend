import { Injectable, NestMiddleware } from '@nestjs/common'
import { Request, Response, NextFunction } from 'express'
import { Query as ExpressQuery } from 'express-serve-static-core'

import { PrismaService } from '@modules/prisma/prisma.service'

export type ScheduleReportRequest = Request<
  { [key: string]: any },
  { orgId: number; id: number },
  Record<string, any>,
  ExpressQuery,
  { report: any } // it's complicated to infer typing from prisma find with include/select.
>

@Injectable()
export class ValidateScheduleReportMiddleware implements NestMiddleware {
  constructor(private readonly prisma: PrismaService) {}

  async use(req: ScheduleReportRequest, res: Response, next: NextFunction) {
    const { id, orgId } = req.body

    const report = await this.prisma.reportDefinition.findFirst({
      where: {
        id,
        orgId,
        isDeleted: false,
      },
      include: {
        ReportDefinitionScopeFilter: true,
      },
    })

    if (!report) {
      return res.status(400).send({
        message: 'Report definition not found',
      })
    }
    req.res.locals = { report }
    next()
  }
}
