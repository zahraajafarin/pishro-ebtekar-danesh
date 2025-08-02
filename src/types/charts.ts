export type RawChartDataItem = {
  title: string;
  data: any;
};

export type SingleSeriesData = [number, number | null];

export type MultiSeriesData = [number, [number | null, number | null, number | null]];

export type ChartDataItem = {
  title: string;
  type: 'single-series' | 'multi-series';
  data: SingleSeriesData[] | MultiSeriesData[];
}

export type SeriesItem = {
  name: string;
  color: string;
  values: { x: number; y: number | null }[];
};