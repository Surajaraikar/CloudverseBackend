import _ from 'lodash'
import { BadRequestException } from '@nestjs/common'
import { Tag } from '@generated/prisma-nestjs-graphql/tag/tag.model'
import { TagType } from '@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { TaggingOutputInterface } from '@common/interfaces/tagging-output.interface'
import { PlatformIAMUtils } from '.'
import {
  AWSTagKeyTagValueDto,
  TagLowerCaseDto,
} from '@modules/data-mapping/tagging/aws/dto/tag.dto'

type TypeALCTag = {
  tagKey?: string
  tagValue?: string
  key?: string
  value?: string
}
namespace CloudTagUtils {
  type TParsedTag = {
    Key: string
    Value: string
  }

  export const getTag = (variant) => {
    let tag =
      _.get(variant, 'labels') ||
      _.get(variant, 'Tags') ||
      _.get(variant, 'tags') ||
      _.get(variant, 'TagSet') ||
      _.get(variant, 'TagList')

    // ALC tags
    if (tag?.tag) {
      tag = parseALCTags(tag.tag)
    }
    return tag
  }

  const parseALCTags = (tags: TypeALCTag[]) => {
    const tagsValue: TParsedTag[] = []
    if (tags?.length) {
      tags.forEach((item) => {
        if (item.tagKey) {
          tagsValue.push({
            Key: item.tagKey,
            Value: item.tagValue,
          })
        }

        if (item.key) {
          tagsValue.push({
            Key: item.key,
            Value: item.value,
          })
        }
      })
    }
    return tagsValue
  }

  export const getTagFromResource = (variant) => {
    const tag = getTag(variant)
    if (!Array.isArray(tag)) {
      const allTags = []

      for (const property in tag) {
        allTags.push(tag[property])
      }
      return allTags
    } else {
      return tag.map((t: Record<string, any>) => {
        if (typeof t === 'object') {
          return t?.Value ?? t?.TagValue
        } else {
          return t
        }
      })
    }
  }

  const isTencentLoadBalancerTag = (tag: any) => {
    return !tag.Value && tag.TagValue
  }

  export const transformTagToObject = (variant): TaggingOutputInterface[] => {
    const tag = getTag(variant)
    const tags = [] as TaggingOutputInterface[]
    if (!Array.isArray(tag)) {
      for (const key in tag) {
        tags.push({
          Key: key,
          Value: tag[key],
        })
      }
    } else {
      return tag.map((t: Record<string, any> | string) => {
        if (typeof t === 'object') {
          if (isTencentLoadBalancerTag(t)) {
            return {
              Key: t.TagKey,
              Value: t.TagValue,
            }
          }
          return {
            Key: t?.Key || t?.key,
            Value: t?.Value || t?.value || '',
          }
        } else {
          if (typeof t === 'string' && t.includes('=')) {
            const temp = t.split('=')
            return {
              Key: temp[0],
              Value: temp[1],
            }
          }
          return {
            Value: t,
          }
        }
      })
    }
    return tags.filter((item) => item.Value)
  }

  export const parseArrayStringTagToArrayObject = (
    tagKey: string,
    tags: string[],
  ): TaggingOutputInterface[] => {
    return tags.map((tag) => {
      return {
        Key: `${tagKey}`,
        Value: tag,
      }
    })
  }

  export const getPolicyIdFromTagValue = (value: string): number => {
    const tempArr = value.split('-')
    return parseInt(tempArr[tempArr.length - 1])
  }

  export const getListPolicyIdFromTag = (tagData: string[]): number[] => {
    const policies = []
    for (const t of tagData) {
      const policyId = getPolicyIdFromTagValue(t)
      if (policies.indexOf(policyId) < 0) {
        policies.push(policyId)
      }
    }
    return policies
  }

  export const transformResourceDataByDepartment = async (
    orgId: number,
    resourceData: {
      cloudId
      tagMapping: {
        tag: Tag
      }[]
    }[],
  ): Promise<any[]> => {
    let orgCharts = []
    try {
      orgCharts = await PlatformIAMUtils.getOrgChartsBySystem(
        orgId,
        process.env.EXTERNAL_ACCESS_TOKEN,
      )
    } catch (error) {
      throw new BadRequestException(
        `Fetch to IAM service to get org charts by system error! ${error}`,
      )
    }
    let dataDeptByTag = []
    if (orgCharts.length > 0) {
      for (const item of resourceData) {
        const { cloudId, tagMapping } = item
        const deptCustomTag = tagMapping
          .map((t) => {
            const { type, value } = t.tag
            if (type == TagType.SERVICE_CATEGORY) {
              const departmentId = value.split('-')[1]
              const departmentInfo = orgCharts.find(
                (orgChart) => orgChart?.id == departmentId,
              )
              return departmentInfo
                ? {
                    cloudId,
                    departmentName: departmentInfo?.label || '',
                  }
                : undefined
            }
          })
          .filter((i) => !!i)

        dataDeptByTag = dataDeptByTag.concat(deptCustomTag)
      }
    }
    return dataDeptByTag
  }

  export const transformTagKeyTagValue = (tags: AWSTagKeyTagValueDto[]) => {
    const tagsKeyValue = tags.map((tag) => {
      return {
        Key: tag.TagKey,
        Value: tag.TagValue,
      }
    })
    return tagsKeyValue
  }

  export const transformTagLowerCase = (tags: TagLowerCaseDto[]) => {
    const tagsKeyValue = tags.map((tag) => {
      return {
        Key: tag.key,
        Value: tag.value,
      }
    })
    return tagsKeyValue
  }
}

export default CloudTagUtils
