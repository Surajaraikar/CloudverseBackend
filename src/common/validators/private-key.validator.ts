import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator'
import { Injectable } from '@nestjs/common'
import { CryptoUtils } from '../../utils'
import { ErrorMessage } from '../constants/error-message.constant'

@ValidatorConstraint({ name: 'IsPrivateKey', async: false })
@Injectable()
export class PrivateKeyRule implements ValidatorConstraintInterface {
  validate(value: string): boolean {
    return CryptoUtils.isPrivateKey(value)
  }

  defaultMessage() {
    return ErrorMessage.INVALID_PRIVATE_KEY
  }
}
