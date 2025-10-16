import React, { useState, useEffect, useRef } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import * as d3 from 'd3';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Filter, TrendingUp, Users, DollarSign, AlertTriangle } from 'lucide-react';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Analytics = () => {
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState('12m');
  const scatterRef = useRef(null);
  const svgRef = useRef(null);

  // Mock data for customer churn analysis
  const generateCustomerData = () => {
    const segments = ['Enterprise', 'SMB', 'Startup'];
    const riskLevels = ['Low', 'Medium', 'High'];
    const data = [];

    for (let i = 0; i < 150; i++) {
      data.push({
        id: `CUST-${1000 + i}`,
        segment: segments[Math.floor(Math.random() * segments.length)],
        engagementScore: Math.random() * 100,
        monthlyRevenue: Math.random() * 5000 + 500,
        tenure: Math.floor(Math.random() * 36) + 1,
        churnRisk: riskLevels[Math.floor(Math.random() * riskLevels.length)],
        healthScore: Math.random() * 100
      });
    }
    return data;
  };

  const customerData = generateCustomerData();

  // Filter data based on selected segment
  const filteredData =
    selectedSegment === 'all'
      ? customerData
      : customerData.filter((d) => d.segment === selectedSegment);

  // Calculate metrics
  const totalCustomers = filteredData.length;
  const highRiskCustomers = filteredData.filter((d) => d.churnRisk === 'High').length;
  const churnRate = ((highRiskCustomers / totalCustomers) * 100).toFixed(1);
  const revenueAtRisk = filteredData
    .filter((d) => d.churnRisk === 'High')
    .reduce((sum, d) => sum + d.monthlyRevenue, 0);

  // D3.js Interactive Scatter Plot
  useEffect(() => {
    if (!svgRef.current || filteredData.length === 0) return;

    const margin = { top: 20, right: 20, bottom: 50, left: 60 };
    const width = scatterRef.current.clientWidth - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    // Clear previous SVG
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3
      .select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3.scaleLinear().domain([0, 100]).range([0, width]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(filteredData, (d) => d.monthlyRevenue)])
      .range([height, 0]);

    const sizeScale = d3.scaleLinear().domain([1, 36]).range([4, 20]);

    const colorScale = d3
      .scaleOrdinal()
      .domain(['Low', 'Medium', 'High'])
      .range(['#10B981', '#F59E0B', '#EF4444']);

    // Axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale).tickFormat((d) => `$${d}`);

    svg
      .append('g')
      .attr('transform', `translate(0,${height})`)
      .call(xAxis)
      .append('text')
      .attr('x', width / 2)
      .attr('y', 40)
      .attr('fill', 'currentColor')
      .attr('text-anchor', 'middle')
      .text('Engagement Score');

    svg
      .append('g')
      .call(yAxis)
      .append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', -50)
      .attr('x', -height / 2)
      .attr('fill', 'currentColor')
      .attr('text-anchor', 'middle')
      .text('Monthly Revenue');

    // Tooltip
    const tooltip = d3
      .select('body')
      .append('div')
      .attr('class', 'd3-tooltip')
      .style('position', 'absolute')
      .style('visibility', 'hidden')
      .style('background', 'rgba(0, 0, 0, 0.8)')
      .style('color', '#fff')
      .style('padding', '10px')
      .style('border-radius', '4px')
      .style('font-size', '12px')
      .style('pointer-events', 'none')
      .style('z-index', '1000');

    // Circles
    svg
      .selectAll('circle')
      .data(filteredData)
      .enter()
      .append('circle')
      .attr('cx', (d) => xScale(d.engagementScore))
      .attr('cy', (d) => yScale(d.monthlyRevenue))
      .attr('r', (d) => sizeScale(d.tenure))
      .attr('fill', (d) => colorScale(d.churnRisk))
      .attr('opacity', 0.7)
      .attr('stroke', '#fff')
      .attr('stroke-width', 1)
      .style('cursor', 'pointer')
      .on('mouseover', (event, d) => {
        tooltip
          .style('visibility', 'visible')
          .html(
            `<strong>${d.id}</strong><br/>
            Segment: ${d.segment}<br/>
            Engagement: ${d.engagementScore.toFixed(1)}<br/>
            Revenue: $${d.monthlyRevenue.toFixed(0)}<br/>
            Tenure: ${d.tenure} months<br/>
            Risk: ${d.churnRisk}`
          );
        d3.select(event.target).attr('opacity', 1).attr('stroke-width', 2);
      })
      .on('mousemove', (event) => {
        tooltip.style('top', event.pageY - 10 + 'px').style('left', event.pageX + 10 + 'px');
      })
      .on('mouseout', (event) => {
        tooltip.style('visibility', 'hidden');
        d3.select(event.target).attr('opacity', 0.7).attr('stroke-width', 1);
      });

    // Legend
    const legend = svg
      .append('g')
      .attr('transform', `translate(${width - 100}, 0)`);

    ['Low', 'Medium', 'High'].forEach((risk, i) => {
      const legendRow = legend.append('g').attr('transform', `translate(0, ${i * 20})`);

      legendRow
        .append('circle')
        .attr('r', 6)
        .attr('fill', colorScale(risk))
        .attr('opacity', 0.7);

      legendRow
        .append('text')
        .attr('x', 15)
        .attr('y', 5)
        .attr('fill', 'currentColor')
        .style('font-size', '12px')
        .text(`${risk} Risk`);
    });

    return () => {
      tooltip.remove();
    };
  }, [filteredData]);

  // Churn Trend Data (Chart.js)
  const churnTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Churn Rate %',
        data: [8.2, 7.8, 8.5, 7.2, 6.9, 7.5, 6.8, 7.1, 6.5, 6.2, 5.9, 5.5],
        fill: true,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderColor: '#EF4444',
        tension: 0.4
      },
      {
        label: 'Target Rate %',
        data: [8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8],
        borderColor: '#10B981',
        borderDash: [5, 5],
        fill: false
      }
    ]
  };

  // Revenue at Risk by Segment
  const revenueRiskData = {
    labels: ['Enterprise', 'SMB', 'Startup'],
    datasets: [
      {
        label: 'Revenue at Risk ($)',
        data: [45000, 28000, 12000],
        backgroundColor: ['#EF4444', '#F59E0B', '#10B981']
      }
    ]
  };

  // Customer Health Distribution
  const healthDistributionData = {
    labels: ['Healthy (80-100)', 'Good (60-80)', 'At Risk (40-60)', 'Critical (<40)'],
    datasets: [
      {
        data: [45, 30, 18, 7],
        backgroundColor: ['#10B981', '#3B82F6', '#F59E0B', '#EF4444']
      }
    ]
  };

  return (
    <section id=\"analytics\" className=\"section-padding\">
      <div className=\"container-custom\">
        <div className=\"section-header\">
          <span className=\"section-label\">Data Insights</span>
          <h2 className=\"section-title\">Customer Churn Analytics</h2>
          <p className=\"section-description\">
            Interactive dashboard showcasing predictive analytics and risk segmentation
          </p>
        </div>

        {/* Filters */}
        <div className=\"analytics-filters\">
          <div className=\"filter-group\">
            <Filter size={18} />
            <label>Segment:</label>
            <select
              value={selectedSegment}
              onChange={(e) => setSelectedSegment(e.target.value)}
              className=\"filter-select\"
            >
              <option value=\"all\">All Segments</option>
              <option value=\"Enterprise\">Enterprise</option>
              <option value=\"SMB\">SMB</option>
              <option value=\"Startup\">Startup</option>
            </select>
          </div>
          <div className=\"filter-group\">
            <label>Timeframe:</label>
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className=\"filter-select\"
            >
              <option value=\"3m\">Last 3 Months</option>
              <option value=\"6m\">Last 6 Months</option>
              <option value=\"12m\">Last 12 Months</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className=\"metrics-dashboard\">
          <div className=\"metric-card-large\">
            <div className=\"metric-icon metric-icon-blue\">
              <Users size={24} />
            </div>
            <div className=\"metric-content\">
              <div className=\"metric-label\">Total Customers</div>
              <div className=\"metric-value\">{totalCustomers.toLocaleString()}</div>
              <div className=\"metric-change positive\">+12% from last month</div>
            </div>
          </div>

          <div className=\"metric-card-large\">
            <div className=\"metric-icon metric-icon-red\">
              <TrendingUp size={24} />
            </div>
            <div className=\"metric-content\">
              <div className=\"metric-label\">Churn Rate</div>
              <div className=\"metric-value\">{churnRate}%</div>
              <div className=\"metric-change negative\">-2.1% improvement</div>
            </div>
          </div>

          <div className=\"metric-card-large\">
            <div className=\"metric-icon metric-icon-yellow\">
              <DollarSign size={24} />
            </div>
            <div className=\"metric-content\">
              <div className=\"metric-label\">Revenue at Risk</div>
              <div className=\"metric-value\">${(revenueAtRisk / 1000).toFixed(1)}K</div>
              <div className=\"metric-change neutral\">Monthly projection</div>
            </div>
          </div>

          <div className=\"metric-card-large\">
            <div className=\"metric-icon metric-icon-orange\">
              <AlertTriangle size={24} />
            </div>
            <div className=\"metric-content\">
              <div className=\"metric-label\">High Risk Customers</div>
              <div className=\"metric-value\">{highRiskCustomers}</div>
              <div className=\"metric-change neutral\">Require attention</div>
            </div>
          </div>
        </div>

        {/* Main Scatter Plot - D3.js */}
        <div className=\"chart-container-main\">
          <div className=\"chart-header\">
            <h3 className=\"chart-title\">Customer Risk Segmentation</h3>
            <p className=\"chart-subtitle\">
              Interactive scatter plot showing customer engagement vs revenue (bubble size = tenure)
            </p>
          </div>
          <div ref={scatterRef} className=\"scatter-plot-container\">
            <svg ref={svgRef}></svg>
          </div>
        </div>

        {/* Supporting Charts - Chart.js */}
        <div className=\"charts-grid\">
          <div className=\"chart-container\">
            <div className=\"chart-header\">
              <h3 className=\"chart-title\">Churn Rate Trend</h3>
              <p className=\"chart-subtitle\">Monthly churn rate vs target over 12 months</p>
            </div>
            <Line
              data={churnTrendData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'top' },
                  tooltip: { mode: 'index', intersect: false }
                },
                scales: {
                  y: {
                    beginAtZero: false,
                    min: 5,
                    max: 10,
                    ticks: { callback: (value) => `${value}%` }
                  }
                }
              }}
              height={300}
            />
          </div>

          <div className=\"chart-container\">
            <div className=\"chart-header\">
              <h3 className=\"chart-title\">Revenue at Risk by Segment</h3>
              <p className=\"chart-subtitle\">Breakdown of at-risk revenue by customer segment</p>
            </div>
            <Bar
              data={revenueRiskData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false }
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { callback: (value) => `$${value / 1000}K` }
                  }
                }
              }}
              height={300}
            />
          </div>

          <div className=\"chart-container\">
            <div className=\"chart-header\">
              <h3 className=\"chart-title\">Customer Health Distribution</h3>
              <p className=\"chart-subtitle\">Overall health score distribution across customer base</p>
            </div>
            <Doughnut
              data={healthDistributionData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'bottom' }
                }
              }}
              height={300}
            />
          </div>
        </div>

        <div className=\"analytics-footer\">
          <p className=\"analytics-note\">
            <strong>Note:</strong> This interactive dashboard demonstrates advanced data visualization
            techniques using D3.js and Chart.js. The scatter plot supports hover interactions,
            real-time filtering, and dynamic updates based on segment selection.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
