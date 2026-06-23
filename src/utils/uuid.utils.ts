import { v4 as uuid } from 'uuid'

namespace UUID {
  export const GenerateId = () => {
    return uuid()
  }
}

export default UUID
