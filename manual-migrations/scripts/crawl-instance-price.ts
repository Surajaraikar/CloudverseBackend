// seed for users

import { HttpService } from '@nestjs/axios'
import { HttpException, HttpStatus } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { catchError, lastValueFrom, map, Observable } from 'rxjs'
import * as fs from 'fs'

const httpService = new HttpService()
const types = {}

export const makeHttpRequest = async (resp: Observable<AxiosResponse>) => {
  return lastValueFrom(
    resp.pipe(
      map((resp) => resp.data),
      catchError((error) => {
        // WARNING: DO NOT LOG HERE
        const responseBody = error.response?.data || {}
        const message =
          responseBody.error ||
          responseBody.errorMessage ||
          error.message ||
          'Internal server error'

        const status =
          error.response?.status || HttpStatus.INTERNAL_SERVER_ERROR

        throw new HttpException(message, status, {
          cause: error,
        })
      }),
    ),
  )
}

async function crawlAzure() {
  let skip = 0
  let next = true
  const azurePrices = []
  while (next) {
    const res = await makeHttpRequest(
      httpService.get('https://prices.azure.com/api/retail/prices', {
        headers: {},
        params: {
          'api-version': '2023-01-01-preview',
          $skip: skip,
          $filter: `serviceName eq 'Virtual Machines' and reservationTerm eq null   and priceType eq 'Consumption' and endswith(productName,'Series')`,
        },
      }),
    )
    const { Items, Count } = res
    next = Count == 100
    skip += Count
    console.log('Fetched:', skip)
    const prices = Items.filter((item) => {
      const { skuName } = item
      return !skuName.includes('Spot') && !skuName.includes('Low Priority')
    }).map((item) => ({
      name: item.armSkuName,
      provider: 'AZURE',
      regionId: item.armRegionName,
      hourlyCost: item.retailPrice,
    }))
    azurePrices.push(...prices)
  }

  fs.writeFile('azure.json', JSON.stringify(azurePrices), function (err) {
    if (err) {
      console.log(err)
    }
  })
}
async function main() {
  console.log('start....')

  await crawlAzure()
  console.log('end....')
}

main().catch(async (e) => {
  console.log('Error >>>', e)
})
