import {
  FaServer,
  FaBolt,
  FaChartLine,
  FaExclamationTriangle
} from "react-icons/fa";

import AlertCenter from "../components/AlertCenter";
import ActivityLog from "../components/ActivityLog";
import { useCloud } from "../context/CloudContext";

function Dashboard() {

  const { servers } = useCloud();

  const totalServers = servers.length;

  const avgCpu =
    Math.round(
      servers.reduce(
        (sum, s) => sum + s.cpu,
        0
      ) / servers.length
    );

  const totalRequests =
    servers.reduce(
      (sum, s) =>
        sum + s.requests,
      0
    );

  const critical =
    servers.filter(
      s => s.cpu > 80
    ).length;

  const card = {
    background:
      "linear-gradient(145deg,#111c34,#1c2a4b)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    borderRadius: "22px",
    padding: "24px",
    boxShadow:
      "0 12px 30px rgba(0,0,0,.25)"
  };

  return (
    <div>

      {/* HERO */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#4F8CFF,#2563EB,#1D4ED8)",

          padding: "40px",

          borderRadius: "28px",

          marginBottom: "30px",

          boxShadow:
            "0 20px 50px rgba(37,99,235,.35)"
        }}
      >

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px"
          }}
        >

          <div>

            <h1
              style={{
                margin: 0,
                fontSize: "42px"
              }}
            >
              Cloud Operations Center
            </h1>

            <p
              style={{
                marginTop: "15px",
                maxWidth: "650px",
                opacity: 0.9,
                fontSize: "16px"
              }}
            >
              Intelligent cloud resource
              optimization, predictive
              workload analysis, dynamic
              load balancing and
              infrastructure monitoring
              platform.
            </p>

          </div>

          <div>

            <div
              style={{
                background:
                  "rgba(255,255,255,0.15)",

                padding:
                  "18px 30px",

                borderRadius:
                  "18px",

                textAlign:
                  "center"
              }}
            >
              <h2
                style={{
                  margin: 0
                }}
              >
                99.97%
              </h2>

              <p
                style={{
                  margin: 0
                }}
              >
                System Uptime
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* KPI CARDS */}

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",

          gap: "20px"
        }}
      >

        <div style={card}>
          <FaServer
            size={32}
            color="#4F8CFF"
          />

          <h1>{totalServers}</h1>

          <p>
            Active Servers
          </p>
        </div>

        <div style={card}>
          <FaBolt
            size={32}
            color="#22c55e"
          />

          <h1>{avgCpu}%</h1>

          <p>
            Average CPU
          </p>
        </div>

        <div style={card}>
          <FaChartLine
            size={32}
            color="#f59e0b"
          />

          <h1>
            {Math.round(
              totalRequests / 1000
            )}K
          </h1>

          <p>
            Requests Processed
          </p>
        </div>

        <div style={card}>
          <FaExclamationTriangle
            size={32}
            color="#ef4444"
          />

          <h1>{critical}</h1>

          <p>
            Critical Alerts
          </p>
        </div>

      </div>

      {/* OVERVIEW + HEALTH */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "2fr 1fr",
          gap: "20px",
          marginTop: "30px"
        }}
      >

        <div style={card}>

          <h2>
            Infrastructure Health
          </h2>

          {servers.map(server => (

            <div
              key={server.id}
              style={{
                marginBottom: "20px"
              }}
            >

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between"
                }}
              >
                <span>
                  {server.name}
                </span>

                <span>
                  {server.cpu}%
                </span>
              </div>

              <div
                style={{
                  height: "12px",
                  background:
                    "#334155",

                  borderRadius:
                    "10px",

                  overflow:
                    "hidden",

                  marginTop:
                    "8px"
                }}
              >

                <div
                  style={{
                    width:
                      `${server.cpu}%`,

                    height:
                      "100%",

                    background:
                      server.cpu > 80
                        ? "#ef4444"
                        : server.cpu > 60
                        ? "#f59e0b"
                        : "#22c55e",

                    transition:
                      "0.5s"
                  }}
                />

              </div>

            </div>

          ))}

        </div>

        <div style={card}>

          <h2>
            Platform Overview
          </h2>

          <p>
            ✔ AI Prediction
          </p>

          <p>
            ✔ Load Balancing
          </p>

          <p>
            ✔ Resource Monitoring
          </p>

          <p>
            ✔ PDF Reporting
          </p>

          <p>
            ✔ Cloud Topology
          </p>

          <p>
            ✔ Real-Time Alerts
          </p>

        </div>

      </div>

      <AlertCenter />

      <ActivityLog />

    </div>
  );
}

export default Dashboard;