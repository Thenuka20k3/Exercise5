d3.csv("./data/Ex5_ARE_Spot_Prices.csv", d => {
    return {
        year: +d["Year"],
        averagePrice: +d["Average Price (notTas-Snowy)"]
    };
})
.then(data => {
    console.log(data);
    drawLineChart(data);
});

const drawLineChart = data => {
    const margin = { top: 50, right: 20, bottom: 60, left: 70 };
    const width = 700;
    const height = 450;

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select("#line-chart")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .style("border", "1px solid black");

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", 25)
        .attr("text-anchor", "middle")
        .style("font-size", "20px")
        .text("Average Spot Price by Year");

    const innerChart = svg.append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    const xScale = d3.scaleLinear()
        .domain(d3.extent(data, d => d.year))
        .range([0, innerWidth]);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.averagePrice)])
        .range([innerHeight, 0]);

    const xAxis = d3.axisBottom(xScale).tickFormat(d3.format("d"));
    const yAxis = d3.axisLeft(yScale);

    innerChart.append("g")
        .attr("transform", `translate(0, ${innerHeight})`)
        .call(xAxis);

    innerChart.append("g")
        .call(yAxis);

    innerChart.append("text")
        .text("Average Price ($ per MWh)")
        .attr("x", -55)
        .attr("y", -10)
        .attr("text-anchor", "start")
        .style("font-size", "14px");

    innerChart.append("text")
        .attr("x", innerWidth / 2)
        .attr("y", innerHeight + 45)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Year");

    innerChart.selectAll("circle")
        .data(data)
        .join("circle")
        .attr("cx", d => xScale(d.year))
        .attr("cy", d => yScale(d.averagePrice))
        .attr("r", 3)
        .attr("fill", "black");

    const lineGenerator = d3.line()
        .x(d => xScale(d.year))
        .y(d => yScale(d.averagePrice));

    innerChart.append("path")
        .attr("d", lineGenerator(data))
        .attr("fill", "none")
        .attr("stroke", "green")
        .attr("stroke-width", 2);
};