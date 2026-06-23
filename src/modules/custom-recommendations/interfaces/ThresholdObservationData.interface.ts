import { ThresholdObservation } from '@generated/prisma-nestjs-graphql/custom-recommendation/threshold-observation'

export type ThresholdObservationDataInterface = ThresholdObservation

export type ThresholdObservationCreateDataInterface = Omit<
  ThresholdObservation,
  'id'
>
