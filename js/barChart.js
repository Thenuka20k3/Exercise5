d3.csv("./data/Ex5_TV_energy_55inchtv_byScreenType.csv", d => {
    return {
        Screen_Tech: d["Screen_Tech"],
        Energy_Consumption: +d["Mean(Labelled energy consumption (kWh/year))"]
    };
})
.then(data => {
    console.log(data);

    data.sort((a, b) => d3.descending(a.Energy_Consumption, b.Energy_Consumption));

    drawBarChart(data);
});

const drawBarChart = data => {
    const margin = { top: 50, right: 20, bottom: 70, left: 70 };
    const width = 700;
    const height = 450;

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select("#bar-chart")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .style("border", "1px solid black");

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", 25)
        .attr("text-anchor", "middle")
        .style("font-size", "20px")
        .text("Energy Consumption by Screen Type");

    const innerChart = svg.append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    const xScale = d3.scaleBand()
        .domain(data.map(d => d.Screen_Tech))
        .range([0, innerWidth])
        .padding(0.3);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.Energy_Consumption)])
        .range([innerHeight, 0]);

    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

    innerChart.append("g")
        .attr("transform", `translate(0, ${innerHeight})`)
        .call(xAxis);

    innerChart.append("g")
        .call(yAxis);

    innerChart.append("text")
        .text("Energy Consumption (kWh)")
        .attr("x", -40)
        .attr("y", -10)
        .attr("text-anchor", "start")
        .style("font-size", "14px");

    innerChart.append("text")
        .attr("x", innerWidth / 2)
        .attr("y", innerHeight + 50)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Screen Type");

    innerChart.selectAll(".bar")
        .data(data)
        .join("rect")
        .attr("class", "bar")
        .attr("x", d => xScale(d.Screen_Tech))
        .attr("y", d => yScale(d.Energy_Consumption))
        .attr("width", xScale.bandwidth())
        .attr("height", d => innerHeight - yScale(d.Energy_Consumption))
        .attr("fill", "#2e7d32");

    innerChart.selectAll(".value-label")
        .data(data)
        .join("text")
        .attr("class", "value-label")
        .text(d => d.Energy_Consumption.toFixed(1))
        .attr("x", d => xScale(d.Screen_Tech) + xScale.bandwidth() / 2)
        .attr("y", d => yScale(d.Energy_Consumption) - 5)
        .attr("text-anchor", "middle")
        .style("font-size", "12px");
};