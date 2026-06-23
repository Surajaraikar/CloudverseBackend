import { Resolver } from '@nestjs/graphql'
import { Volume } from './entities/volume.entity'

@Resolver(() => Volume)
export class VolumesResolver {}
