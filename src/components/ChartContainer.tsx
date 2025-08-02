import type { ChartDataItem } from "../types/charts";
import ChartRenderer from "./ChartRenderer";

type Props = {
  chart: ChartDataItem;
};

export default function ChartContainer({ chart }: Props) {
  return (
    <section className="chart-container">
      <h3 className="container-header">
        <img
          width="35"
          height="35"
          src="https://img.icons8.com/external-royyan-wijaya-detailed-outline-royyan-wijaya/50/external-chart-business-royyan-wijaya-detailed-outline-royyan-wijaya-2.png"
          alt="external-chart-business-royyan-wijaya-detailed-outline-royyan-wijaya-2"
        />
        {chart.title}
      </h3>
      <ChartRenderer chart={chart} />
    </section>
  );
}
