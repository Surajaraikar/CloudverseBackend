import { registerEnumType } from '@nestjs/graphql'

export enum Unit {
  percent = 'percent',
  count = 'count',
  countSecond = 'countSecond',
  operation = 'operation',
  byte = 'byte',
  byteSecond = 'byteSecond',
  kb = 'kb',
  kbSecond = 'kbSecond',
  mb = 'mb',
  mbSecond = 'mbSecond',
  gb = 'gb',
  gbSecond = 'gbSecond',
  day = 'day',
  second = 'second',
  millisecond = 'millisecond',
  minute = 'minute',
}

registerEnumType(Unit, {
  name: 'Unit',
  description: undefined,
})
