namespace ResourceMetricUtils {
  export const convertToPercent = (
    valueInBytes: number,
    totalInBytes: number,
  ) => {
    return (valueInBytes / totalInBytes) * 100
  }
}

export default ResourceMetricUtils
