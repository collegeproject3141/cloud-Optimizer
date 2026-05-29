import { useCloud } from "../context/CloudContext";

function Prediction() {

  const { servers } = useCloud();

  return (
    <div>

      <h1
        style={{
          fontSize: "34px",
          marginBottom: "5px"
        }}
      >
        AI Prediction Engine
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "30px"
        }}
      >
        Intelligent Resource Forecasting & Risk Analysis
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(320px,1fr))",
          gap: "20px"
        }}
      >

        {servers.map((server) => {

          const predicted =
            Math.min(
              server.cpu +
              Math.floor(Math.random() * 15),
              100
            );

          const risk =
            (predicted / 10).toFixed(1);

          const recommendation =
            predicted > 85
              ? "Scale Resources"
              : predicted > 70
              ? "Monitor Closely"
              : "Stable";

          return (

            <div
              key={server.id}
              style={{
                background:
                  "linear-gradient(135deg,#1e293b,#334155)",

                padding: "24px",

                borderRadius: "20px",

                boxShadow:
                  "0 10px 20px rgba(0,0,0,0.3)"
              }}
            >

              <h2>
                {server.name}
              </h2>

              <div
                style={{
                  marginTop: "20px"
                }}
              >

                <p>
                  Current CPU
                </p>

                <h1>
                  {server.cpu}%
                </h1>

              </div>

              <div
                style={{
                  marginTop: "20px"
                }}
              >

                <p>
                  Forecast CPU
                </p>

                <h1
                  style={{
                    color:
                      predicted > 85
                        ? "#ef4444"
                        : "#22c55e"
                  }}
                >
                  {predicted}%
                </h1>

              </div>

              <div
                style={{
                  marginTop: "20px"
                }}
              >

                <p>
                  Risk Score
                </p>

                <h2>
                  {risk}/10
                </h2>

              </div>

              <div
                style={{
                  marginTop: "20px"
                }}
              >

                <p>
                  Recommended Action
                </p>

                <h3
                  style={{
                    color:
                      predicted > 85
                        ? "#ef4444"
                        : predicted > 70
                        ? "#f59e0b"
                        : "#22c55e"
                  }}
                >
                  {recommendation}
                </h3>

              </div>

            </div>

          );

        })}

      </div>

    </div>
  );
}

export default Prediction;