import type { MultiSeriesData, SeriesItem } from "../types/charts";


export function transformMultiSeriesData(data: MultiSeriesData[]): SeriesItem[] {
  const colors = ["blue", "green", "red"];

  const series: SeriesItem[] = [0, 1, 2].map((i) => ({
    name: `Series ${i + 1}`,
    color: colors[i],
    values: data.map(([x, ys]) => ({
      x,
      y: ys[i] ?? null,
    })),
  }));

  return series;
}