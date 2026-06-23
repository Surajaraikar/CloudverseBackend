import { ScopeOperatorEnum } from '../../../common/enums/scope-operator.enum'
import { ScopeTypeEnum } from '../../../common/enums/scope-type.enum'
import * as Joi from 'joi'

const PreconditionSchema = Joi.object({
  type: Joi.string()
    .valid(...Object.values(ScopeTypeEnum))
    .required(),
  operator: Joi.string()
    .valid(...Object.values(ScopeOperatorEnum))
    .required(),
  values: Joi.array().min(1).required().items(Joi.string(), Joi.number()),
  order: Joi.number(),
}).options({
  abortEarly: true,
  stripUnknown: true,
})

export const CustomDataFilterSchema = Joi.object({
  filterType: Joi.string().valid(...Object.values(ScopeTypeEnum)),
  filterTypeIds: Joi.array().items(Joi.string()).optional(),
  precondition: Joi.array().items(PreconditionSchema),
  isUsedForPerspective: Joi.boolean(),
  perspectiveId: Joi.number(),
})
