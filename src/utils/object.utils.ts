import _ from 'lodash'

namespace ObjectUtils {
  export const isEmpty = (object: any): boolean => {
    return _.isEmpty(object)
  }
}

export default ObjectUtils
