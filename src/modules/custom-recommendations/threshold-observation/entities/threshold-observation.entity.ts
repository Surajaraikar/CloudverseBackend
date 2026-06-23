import { ThresholdObservation as ThresholdObservationModel } from '@generated/prisma-nestjs-graphql/custom-recommendation/threshold-observation'
import { ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ThresholdObservationEntity extends ThresholdObservationModel {}
