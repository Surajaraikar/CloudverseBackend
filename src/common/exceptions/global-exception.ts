import { HttpStatus } from '@nestjs/common'

export class GlobalException extends Error {
  private readonly _statusCode: HttpStatus

  constructor(
    message: string = 'INTERNAL_SERVER_ERROR',
    statusCode: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
    stack?: string,
  ) {
    super(message)
    this.name = this.constructor.name
    this._statusCode = statusCode
    this.stack = stack
  }

  get statusCode(): HttpStatus {
    return this._statusCode
  }
}
