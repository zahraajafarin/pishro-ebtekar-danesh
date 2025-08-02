import data from '../data/data.json'
import type { RawChartDataItem, ChartDataItem, SingleSeriesData, MultiSeriesData } from "../types/charts";

export const isMultiSeriesData = (
  data: SingleSeriesData[] | MultiSeriesData[]
): data is MultiSeriesData[] => {
  return Array.isArray(data[0]?.[1]);
}


export const processChartData = (rawData: RawChartDataItem[]): ChartDataItem[] => {
  return rawData.map(item => {
    const isMulti = isMultiSeriesData(item.data);
    return {
      ...item,
        type: isMulti ? "multi-series" : "single-series",
    };
  });
}

const chartsData = processChartData(data)

export default chartsData;