import { LIST_RESOURCE_CATEGORY_DISPLAY } from '../resource-type.constant'

export const IntegrationJobInfoQuery = {
  where: {
    resourceType: {
      is: {
        category: {
          name: {
            in: LIST_RESOURCE_CATEGORY_DISPLAY,
          },
        },
      },
    },
  },
  include: {
    resourceType: true,
    _count: {
      select: {
        resourceData: true,
      },
    },
  },
  orderBy: {
    resourceTypeId: 'asc',
  },
}
