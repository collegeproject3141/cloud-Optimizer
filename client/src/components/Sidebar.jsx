import { Link, useLocation } from "react-router-dom";

import {
  FaTachometerAlt,
  FaServer,
  FaBalanceScale,
  FaChartBar,
  FaBrain,
  FaProjectDiagram,
  FaFileAlt,
  FaCog
} from "react-icons/fa";

function Sidebar() {

  const location = useLocation();

  const menuItems = [
    {
      path: "/",
      icon: <FaTachometerAlt />,
      label: "Dashboard"
    },
    {
      path: "/servers",
      icon: <FaServer />,
      label: "Servers"
    },
    {
      path: "/load-balancer",
      icon: <FaBalanceScale />,
      label: "Load Balancer"
    },
    {
      path: "/analytics",
      icon: <FaChartBar />,
      label: "Analytics"
    },
    {
      path: "/prediction",
      icon: <FaBrain />,
      label: "Prediction"
    },
    {
      path: "/topology",
      icon: <FaProjectDiagram />,
      label: "Topology"
    },
    {
      path: "/reports",
      icon: <FaFileAlt />,
      label: "Reports"
    },
    {
      path: "/settings",
      icon: <FaCog />,
      label: "Settings"
    }
  ];

  return (
    <div
      style={{
        width: "280px",
        minHeight: "100vh",

        background:
          "linear-gradient(180deg,#081120,#0B1426)",

        borderRight:
          "1px solid rgba(255,255,255,0.06)",

        padding: "25px",

        display: "flex",
        flexDirection: "column",

        boxShadow:
          "10px 0 40px rgba(0,0,0,.25)"
      }}
    >

      {/* LOGO */}

      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "white"
        }}
      >
        <div
          style={{
            marginBottom: "35px",
            paddingBottom: "25px",

            borderBottom:
              "1px solid rgba(255,255,255,0.08)"
          }}
        >

          <h2
            style={{
              margin: 0,
              fontSize: "26px"
            }}
          >
            ☁ Cloud Optimizer
          </h2>

          <p
            style={{
              marginTop: "8px",
              color: "#94a3b8",
              fontSize: "13px"
            }}
          >
            AI Infrastructure Platform
          </p>

        </div>
      </Link>

      {/* NAVIGATION */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }}
      >

        {menuItems.map(item => {

          const active =
            location.pathname === item.path;

          return (

            <Link
              key={item.path}
              to={item.path}
              style={{
                textDecoration: "none"
              }}
            >

              <div
                style={{
                  display: "flex",
                  alignItems: "center",

                  gap: "14px",

                  padding:
                    "14px 18px",

                  borderRadius:
                    "14px",

                  background:
                    active
                      ? "linear-gradient(135deg,#4F8CFF,#2563EB)"
                      : "transparent",

                  color:
                    active
                      ? "white"
                      : "#cbd5e1",

                  transition:
                    "all 0.3s ease",

                  fontWeight:
                    active
                      ? "600"
                      : "500",

                  boxShadow:
                    active
                      ? "0 10px 25px rgba(37,99,235,.35)"
                      : "none"
                }}
              >

                <span
                  style={{
                    fontSize: "18px"
                  }}
                >
                  {item.icon}
                </span>

                <span>
                  {item.label}
                </span>

              </div>

            </Link>

          );

        })}

      </div>

      {/* FOOTER */}

      <div
        style={{
          marginTop: "auto"
        }}
      >

        <div
          style={{
            background:
              "linear-gradient(135deg,#111C34,#1B2A4A)",

            padding: "18px",

            borderRadius: "16px",

            border:
              "1px solid rgba(255,255,255,0.06)"
          }}
        >

          <h4
            style={{
              margin: 0,
              marginBottom: "8px"
            }}
          >
            System Status
          </h4>

          <p
            style={{
              margin: 0,
              color: "#22c55e"
            }}
          >
            ● Operational
          </p>

        </div>

        <div
          style={{
            marginTop: "15px",
            textAlign: "center",
            color: "#64748b",
            fontSize: "12px"
          }}
        >
          Version 1.0
        </div>

      </div>

    </div>
  );
}

export default Sidebar;