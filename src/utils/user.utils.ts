import { USER } from '../common/constants/user.constant'
import { UserInfoEntity } from '../common/entities/user-info.entity'
import { CurrentUserInterface } from '../common/interfaces/current-user.interface'
import HttpUtils, { HttpRequestHeaders } from './http.utils'
import { BadRequestException } from '@nestjs/common'
import { ErrorMessage } from '../common/constants/error-message.constant'

const GET_USERS_INFO_BY_ID_LIST_URL = `
query Query($data: FindAllUsersInput) {
  users(data: $data) {
    nodes {
      id
      firstName
      lastName
      name
      email
      name
      organizationId
      userId
      isDeleted
    }
    totalCount
    pageInfo {
      currentPage
      nodeCount
      hasNextPage
      hasPrevPage
    }
  }
}
`

export namespace UserUtils {
  export function makeHeaderFromUser(
    user: CurrentUserInterface,
  ): HttpRequestHeaders {
    const header: HttpRequestHeaders = {}
    header[USER.id] = String(user.id)
    header[USER.organizationId] = String(user.orgId)
    header[USER.email] = user.email
    header[USER.authorization] = user.accessToken
    header[USER.correlationId] = user.correlationId + ''
    header.requestId = user.requestId

    return header
  }

  export async function getUsersInfoByIdList(
    user: CurrentUserInterface,
    userIds: number[],
  ): Promise<Array<UserInfoEntity>> {
    userIds = Array.from(new Set(userIds)).filter(
      (id) => typeof id !== 'undefined',
    )
    const body = {
      query: GET_USERS_INFO_BY_ID_LIST_URL,
      variables: {
        data: {
          userIds,
          take: userIds.length,
          includeDeleted: true,
        },
      },
    }
    const {
      data: {
        users: { nodes },
      },
    } = await HttpUtils.postJson(
      process.env.CMP_ENDPOINT_GET_CURRENT_USER,
      body,
      { ...makeHeaderFromUser(user), ...HttpUtils.remakeTxHeader(user) },
    )
    return nodes
  }

  export async function mapUserInfo<T>(
    currentUser: CurrentUserInterface,
    nodes: T[],
  ): Promise<Array<T>> {
    // request list of id user with field createdBy, updatedBy
    const userIds = {
      createdBy: new Set(),
      updatedBy: new Set(),
    }
    nodes.forEach((node) => {
      if (node['createdBy']) {
        userIds.createdBy.add(+node['createdBy'])
      }
      if (node['updatedBy']) {
        userIds.updatedBy.add(+node['updatedBy'])
      }
    })

    const userInfoCreatedBy = await UserUtils.getUsersInfoByIdList(
      currentUser,
      Array.from(userIds.createdBy.values()) as number[],
    )
    const userInfoUpdatedBy = await UserUtils.getUsersInfoByIdList(
      currentUser,
      Array.from(userIds.updatedBy.values()) as number[],
    )

    nodes.forEach((node) => {
      const createdByUser: UserInfoEntity = userInfoCreatedBy.find(
        (item: UserInfoEntity) => item.userId === +node['createdBy'],
      )
      const updatedByUser = userInfoUpdatedBy.find((item: UserInfoEntity) =>
        node['updatedBy'] ? item.userId === +node['updatedBy'] : false,
      )
      node['createdByUser'] = createdByUser
      node['updatedByUser'] = updatedByUser
    })
    return nodes
  }

  export async function validateUserBelongOrg(user: CurrentUserInterface, orgId: number) {
    const { accessToken } = user
    const data = {
      query: `query Organizations{
        organizations {
          id
          name
        }
      }`,
      variables: {},
    }

    const response = await HttpUtils.postJson(
      process.env.CMP_ENDPOINT_GET_CURRENT_USER,
      data,
      {
        ...HttpUtils.remakeTxHeader(user),
        Authorization: accessToken,
      },
    )

    const organizations = response?.data?.organizations;
    const belongsToOrg = organizations?.some((org) => org.id === orgId);
  
    if (!belongsToOrg) {
      throw new BadRequestException(ErrorMessage.USER_DOES_NOT_EXISTS_IN_THE_ORG);
    }

    return true
  }
}
