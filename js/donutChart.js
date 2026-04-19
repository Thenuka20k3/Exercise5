d3.csv("./data/Ex5_TV_size_category.csv", d => {
    return {
        ScreenSize_Category: d["ScreenSize_Category"],
        count: +d["count"]
    };
})
.then(data => {
    console.log(data);
    drawDonutChart(data);
});

const drawDonutChart = data => {
    const width = 700;
    const height = 450;
    const radius = 120;

    const svg = d3.select("#donut-chart")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .style("border", "1px solid black");

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", 30)
        .attr("text-anchor", "middle")
        .style("font-size", "20px")
        .text("TV Screen Size Distribution");

    const innerChart = svg.append("g")
        .attr("transform", `translate(250, 240)`);

    const colorScale = d3.scaleOrdinal()
        .domain(data.map(d => d.ScreenSize_Category))
        .range(d3.schemeSet2);

    const pieGenerator = d3.pie()
        .value(d => d.count)
        .sort(null);

    const arcGenerator = d3.arc()
        .innerRadius(70)
        .outerRadius(radius);

    const arcData = pieGenerator(data);

    innerChart.selectAll("path")
        .data(arcData)
        .join("path")
        .attr("d", arcGenerator)
        .attr("fill", d => colorScale(d.data.ScreenSize_Category))
        .attr("stroke", "white")
        .attr("stroke-width", 2);

    innerChart.selectAll(".slice-label")
        .data(arcData)
        .join("text")
        .attr("class", "slice-label")
        .text(d => d.data.ScreenSize_Category)
        .attr("transform", d => `translate(${arcGenerator.centroid(d)})`)
        .attr("text-anchor", "middle")
        .style("font-size", "12px");

    const legend = svg.append("g")
        .attr("transform", "translate(500, 140)");

    data.forEach((d, i) => {
        const legendRow = legend.append("g")
            .attr("transform", `translate(0, ${i * 30})`);

        legendRow.append("rect")
            .attr("width", 16)
            .attr("height", 16)
            .attr("fill", colorScale(d.ScreenSize_Category));

        legendRow.append("text")
            .attr("x", 24)
            .attr("y", 13)
            .text(`${d.ScreenSize_Category}: ${d.count}`)
            .style("font-size", "12px");
    });
};