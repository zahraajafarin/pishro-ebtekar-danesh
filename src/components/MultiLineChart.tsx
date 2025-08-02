import * as d3 from "d3";
import { useEffect, useRef } from "react";
import type { SeriesItem } from "../types/charts";

type Props = {
  series: SeriesItem[];
};

export default function MultiLineChart({ series }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    ref.current.innerHTML = "";

    const width = ref.current.clientWidth;
    const height = width * 0.5;
    const margin = { top: 40, right: 40, bottom: 40, left: 40 };

    const allX = series[0].values.map((d) => d.x);
    const allY = series.flatMap((s) => s.values.map((v) => v.y)).filter((y): y is number => y !== null);


    const x = d3
      .scaleLinear()
      .domain(d3.extent(allX) as [number, number])
      .range([margin.left, width - margin.right]);

    const y = d3
      .scaleLinear()
      .domain([d3.min(allY)!, d3.max(allY)!])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const svg = d3
          .create("svg")
          .attr("width", width)
          .attr("height", height)
          .attr("viewBox", [0, 0, width, height])
          .attr("style", "max-width: 100%; height: auto; height: intrinsic;");

    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));

    for (const s of series) {
      const line = d3.line<{ x: number; y: number | null }>()
        .defined(d => d.y !== null)
        .x(d => x(d.x))
        .y(d => y(d.y!));

      svg.append("path")
        .datum(s.values)
        .attr("fill", "none")
        .attr("stroke", s.color)
        .attr("stroke-width", 1.5)
        .attr("d", line);
    }

    ref.current.appendChild(svg.node()!);
  }, [series]);

  return <div ref={ref} />;
}
