import * as d3 from "d3";
import { useEffect, useRef } from "react";
import type { SingleSeriesData } from "../types/charts";

type Props = {
  data: SingleSeriesData[];
};

export default function SingleLineChart({ data }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    ref.current.innerHTML = "";

    const width = ref.current.clientWidth;
    const height = width * 0.5;
    const margin = { top: 40, right: 40, bottom: 40, left: 40 };

    const x = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d[0]) as [number, number])
      .range([margin.left, width - margin.right]);
    const y = d3
      .scaleLinear()
      .domain([
        d3.min(data, (d) => d[1] ?? 0) ?? 0,
        d3.max(data, (d) => d[1] ?? 0) ?? 1,
      ])
      .range([height - margin.bottom, margin.top]);

    const line = d3
      .line<SingleSeriesData>()
      .defined((d) => d[1] !== null)
      .x((d) => x(d[0]))
      .y((d) => y(d[1]!));

    const svg = d3
      .create("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [0, 0, width, height])
      .attr("style", "max-width: 100%; height: auto; height: intrinsic;");

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x).tickSizeInner(5).tickSizeOuter(0));
    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y).tickSizeInner(5).tickSizeOuter(0));

    svg
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#ccc")
      .attr("stroke-width", 1.5)
      .attr("d", line);
    svg
      .append("path")
      .datum(data.filter((d) => d[1] !== null))
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 1.5)
      .attr(
        "d",
        d3
          .line<SingleSeriesData>()
          .x((d) => x(d[0]))
          .y((d) => y(d[1]!))
      );

    ref.current.appendChild(svg.node()!);
  }, [data]);

  return <div ref={ref} />;
}
