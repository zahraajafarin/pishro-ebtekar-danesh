import type { ChartDataItem, SingleSeriesData, MultiSeriesData } from "../types/charts";
import SingleLineChart from "./SingleLineChart";
import MultiLineChart from "./MultiLineChart";
import { transformMultiSeriesData } from "../utils/transformMultiSeriesData";

type Props = {
  chart: ChartDataItem;
};

export default function ChartRenderer({ chart }: Props) {
  if (chart.type === "single-series") {
    return <SingleLineChart data={chart.data as SingleSeriesData[]} />;
  }

  if (chart.type === "multi-series") {
    const transformedData = transformMultiSeriesData(chart.data as MultiSeriesData[]);
    return <MultiLineChart series={transformedData} />;
  }

  return <div>Unsupported chart type</div>;
}
