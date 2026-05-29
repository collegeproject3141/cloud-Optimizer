import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

import { useCloud } from "../context/CloudContext";

function Analytics() {

  const { servers } = useCloud();

  const cpuData = servers.map(server => ({
    name: server.name,
    cpu: server.cpu
  }));

  const ramData = servers.map(server => ({
    name: server.name,
    ram: server.ram
  }));

  const statusData = [
    {
      name:"Healthy",
      value:
        servers.filter(
          s => s.cpu <= 80
        ).length
    },
    {
      name:"Critical",
      value:
        servers.filter(
          s => s.cpu > 80
        ).length
    }
  ];

  const tooltipStyle = {
    background:"#0f172a",
    border:"none",
    borderRadius:"12px",
    color:"white"
  };

  return (
    <div>

      <h1
        style={{
          fontSize:"34px"
        }}
      >
        Analytics Dashboard
      </h1>

      <p
        style={{
          color:"#94a3b8",
          marginBottom:"30px"
        }}
      >
        Infrastructure Intelligence & Monitoring
      </p>

      <div
        style={{
          display:"grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(450px,1fr))",
          gap:"20px"
        }}
      >

        <div
          style={{
            background:
              "linear-gradient(135deg,#1e293b,#334155)",
            padding:"20px",
            borderRadius:"20px"
          }}
        >
          <h3>CPU Utilization</h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={cpuData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip contentStyle={tooltipStyle}/>
              <Bar
                dataKey="cpu"
                fill="#3b82f6"
                radius={[8,8,0,0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div
          style={{
            background:
              "linear-gradient(135deg,#1e293b,#334155)",
            padding:"20px",
            borderRadius:"20px"
          }}
        >
          <h3>RAM Consumption</h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <LineChart data={ramData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip contentStyle={tooltipStyle}/>
              <Line
                dataKey="ram"
                stroke="#22c55e"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div
          style={{
            background:
              "linear-gradient(135deg,#1e293b,#334155)",
            padding:"20px",
            borderRadius:"20px"
          }}
        >
          <h3>Server Health Distribution</h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                outerRadius={110}
              >
                <Cell fill="#22c55e"/>
                <Cell fill="#ef4444"/>
              </Pie>
              <Tooltip contentStyle={tooltipStyle}/>
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}

export default Analytics;