import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { ResourceStateObservation } from '@prisma/client'
import { ResourceDataModel } from '../entities/resource-data.entity'

@Injectable()
export class StateObservationService {
  constructor(private readonly prisma: PrismaService) {}
  private logger = new Logger(StateObservationService.name)

  async createOnStateChanged(
    oldResources: ResourceDataModel[],
    newResources: ResourceDataCreateInterface[],
  ): Promise<void> {
    const changedStateResources: Omit<ResourceStateObservation, 'id'>[] = []

    for (const newResource of newResources) {
      const matchedOldChangedResource = oldResources.find((oldResource) => {
        const isStateChanged =
          newResource.resourceState &&
          newResource.resourceState !== oldResource.resourceState

        return newResource.cloudId === oldResource.cloudId && isStateChanged
      })

      if (matchedOldChangedResource) {
        changedStateResources.push({
          resourceDataId: matchedOldChangedResource.id,
          fromState: matchedOldChangedResource.resourceState,
          toState: newResource.resourceState,
          datetime: new Date(),
        })
      }
    }

    this.prisma.resourceStateObservation
      .createMany({ data: changedStateResources })
      .catch((err) =>
        this.logger.error(
          `Cannot create resource state observation due to error: ${err.toString()}.`,
        ),
      )
  }

  async createOnResourceAdded(newResources: any[]): Promise<void> {
    const newResourceObservations = newResources.map((resource) => ({
      resourceDataId: resource.id,
      fromState: '',
      toState: resource.resourceState,
      datetime: new Date(),
    }))
    this.prisma.resourceStateObservation
      .createMany({
        data: newResourceObservations,
      })
      .catch((err) =>
        this.logger.error(
          `Cannot create resource state observation due to error: ${err.toString()}.`,
        ),
      )
  }

  async findLastState(resourceId: number): Promise<ResourceStateObservation> {
    return this.prisma.resourceStateObservation.findFirst({
      where: {
        resourceDataId: resourceId,
      },
      orderBy: {
        datetime: 'desc',
      },
    })
  }
}
