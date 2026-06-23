import { Injectable } from '@nestjs/common'
import { Condition, Prisma } from '@prisma/client'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CreateTagConditionArgs } from './args/create-tag-condition.args'
import { OrganizationTagConditionNameEnum } from '@common/enums/organization-tag-condition-name.enum'
import { DescribeTagsByOrganizationTagConditionsArgs } from './args/describe-tags-by-organization-tag-conditions.args'

@Injectable()
export class OrganizationTagConditionService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * This function creates a tag condition for an organization using input data and connects it to
   * specified tags.
   * @param {number} orgId - The ID of the organization for which the tag condition is being created.
   * @param {CreateTagConditionArgs} createTagConditionArgs - An object containing the following
   * properties:
   * @returns The `createTagCondition` method is returning a Promise that resolves to the result of
   * creating a new organization tag condition using the Prisma client.
   */
  async createTagCondition(
    orgId: number,
    createTagConditionArgs: CreateTagConditionArgs,
  ) {
    // Create some data to pass to the Prisma client
    const { name, description, condition, tagIds } = createTagConditionArgs

    // Check the Tag Condition existed or not
    const oTCondition = await this.prisma.organizationTagCondition.findUnique({
      where: {
        orgId_name: {
          orgId,
          name,
        },
      },
      select: {
        id: true,
        Tag: {
          select: {
            id: true,
          },
        },
      },
    })

    const tagsConnect = tagIds.map((tagId) => ({ id: tagId }))
    if (!oTCondition) {
      // Create the new Org Tag Condition
      const dataCreate: Prisma.OrganizationTagConditionCreateInput = {
        orgId: orgId,
        name: name,
        description: description
          ? description
          : this.generateTheDescriptionDefault(name, condition),
        condition: condition ? condition : Condition.SOME,
        Tag: {
          connect: tagsConnect,
        },
      }
      // Create the tag condition
      return this.prisma.organizationTagCondition.create({
        data: dataCreate,
      })
    }

    const dataUpdate: Prisma.OrganizationTagConditionUpdateInput = {
      description: description
        ? description
        : this.generateTheDescriptionDefault(name, condition),
      condition: condition ? condition : Condition.SOME,
      Tag: {
        disconnect: oTCondition.Tag,
        connect: tagsConnect,
      },
    }

    return this.prisma.organizationTagCondition.update({
      where: {
        id: oTCondition.id,
      },
      data: dataUpdate,
    })
  }

  /**
   * This function retrieves tags based on the organization ID and tag name.
   * @param {number} orgId - The ID of the organization for which the tags are being described.
   * @param {DescribeTagsByOrganizationTagConditionsArgs} describeTagsByOrganizationTagConditionsArgs -
   * `describeTagsByOrganizationTagConditionsArgs` is an object that contains the conditions to filter
   * the tags. In this case, it has a property `name` which is used to filter the tags by their name. The
   * function uses this object to construct a `where` clause for the Prisma query
   * @returns This function returns an array of tags that match the specified organization ID and tag
   * conditions. The tags are retrieved using the Prisma ORM's `findMany` method.
   */
  async describeTags(
    orgId: number,
    describeTagsByOrganizationTagConditionsArgs: DescribeTagsByOrganizationTagConditionsArgs,
  ) {
    const { name } = describeTagsByOrganizationTagConditionsArgs
    return this.prisma.tag.findMany({
      where: {
        orgId,
        OrganizationTagCondition: {
          name,
          orgId,
        },
      },
    })
  }

  private generateTheDescriptionDefault(
    name: OrganizationTagConditionNameEnum,
    condition: Condition,
  ): string {
    const con = condition.toLowerCase()
    switch (name) {
      case OrganizationTagConditionNameEnum.PRODUCTION_TAG:
        return `If the resources have ${con} tags or labels related to this condition. It will be the resource for the Production environment`
      default:
        return `If the resources have some tags or labels related to this condition. It will be the resource for the Production environment`
    }
  }
}
