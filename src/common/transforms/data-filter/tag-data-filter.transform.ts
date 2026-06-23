import { CloudProvider } from '@prisma/client'

export default function TagDataFilterTransform(
  tagData: {
    id: number
    key: string
    value: string
    provider?: CloudProvider
  }[],
) {
  return tagData.map((t) => {
    return {
      label: renderKeyValueTag(t.key, t.value),
      value: t.id,
      variant: {
        provider: t.provider,
      },
    }
  })
}

function renderKeyValueTag(key: string, value: string): string {
  if (key && value) {
    return `${key} = ${value}`
  } else if (key) {
    return `${key} = `
  } else if (value) {
    return value
  }
  return ''
}
