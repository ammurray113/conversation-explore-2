import React, { useRef, useEffect } from "react";
import * as d3 from "d3";
import { sankey, sankeyLinkHorizontal } from "d3-sankey";

const mechanicsColors = {
  "Warm Greeting": "#4dd0e1",
  "Customer Identity Verification": "#9575cd",
  "Customer Issue Verification": "#fbc02d",
  "Information Gathering": "#81c784",
  "Issue Confirmation": "#ff8a65",
  "Effective Troubleshooting": "#64b5f6",
  "Relay Resolution Steps": "#ffd54f",
  "Relay Closure": "#90a4ae",
  "Customer Satisfaction": "#aed581"
};

function SankeyDiagram({ steps, timestamp }) {
  const ref = useRef();
  const width = 800;
  const height = 350;

  useEffect(() => {
    if (!steps || steps.length < 2) return;
    const svg = d3.select(ref.current);
    svg.selectAll("*").remove();

    // Build nodes and links from steps
    const nodes = [];
    const nodeMap = {};
    steps.forEach((step, i) => {
      if (!nodeMap[step]) {
        nodeMap[step] = { name: step };
        nodes.push(nodeMap[step]);
      }
    });
    const links = [];
    for (let i = 0; i < steps.length - 1; i++) {
      const source = nodes.findIndex((n) => n.name === steps[i]);
      const target = nodes.findIndex((n) => n.name === steps[i + 1]);
      if (source !== -1 && target !== -1) {
        links.push({ source, target, value: 1 });
      }
    }

    const sankeyGen = sankey()
      .nodeWidth(32)
      .nodePadding(24)
      .extent([
        [0, 0],
        [width, height - 60]
      ]);

    const sankeyData = sankeyGen({ nodes: nodes.map((d) => ({ ...d })), links: links.map((d) => ({ ...d })) });

    // Draw links
    svg
      .append("g")
      .selectAll("path")
      .data(sankeyData.links)
      .join("path")
      .attr("d", sankeyLinkHorizontal())
      .attr("stroke", (d) => mechanicsColors[sankeyData.nodes[d.source.index].name] || "#bbb")
      .attr("stroke-width", (d) => Math.max(1, d.width))
      .attr("fill", "none")
      .attr("opacity", 0.5);

    // Draw nodes
    svg
      .append("g")
      .selectAll("rect")
      .data(sankeyData.nodes)
      .join("rect")
      .attr("x", (d) => d.x0)
      .attr("y", (d) => d.y0)
      .attr("height", (d) => d.y1 - d.y0)
      .attr("width", (d) => d.x1 - d.x0)
      .attr("fill", (d) => mechanicsColors[d.name] || "#ccc")
      .attr("stroke", "#333");

    // Node labels
    svg
      .append("g")
      .selectAll("text")
      .data(sankeyData.nodes)
      .join("text")
      .attr("x", (d) => d.x0 - 8)
      .attr("y", (d) => (d.y0 + d.y1) / 2)
      .attr("text-anchor", "end")
      .attr("alignment-baseline", "middle")
      .attr("font-size", 16)
      .attr("fill", "#222")
      .text((d) => d.name);

    // Timeline axis (bottom)
    const axisY = height - 20;
    const axis = d3.axisBottom(
      d3.scaleLinear().domain([0, timestamp]).range([0, width])
    ).ticks(6).tickFormat((d) => `${d}s`);
    svg
      .append("g")
      .attr("transform", `translate(0,${axisY})`)
      .call(axis);
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", height - 2)
      .attr("text-anchor", "middle")
      .attr("font-size", 12)
      .attr("fill", "#666")
      .text("Conversation Duration (seconds)");
  }, [steps, timestamp]);

  return (
    <svg ref={ref} width={width} height={height} style={{ background: "#fafafa", borderRadius: 8, border: "1px solid #eee" }} />
  );
}

export default SankeyDiagram;