import { useCloud } from "../context/CloudContext";

function Servers() {

  const { servers } = useCloud();

  return (
    <div>

      <h1
        style={{
          fontSize: "34px",
          marginBottom: "5px"
        }}
      >
        Server Infrastructure
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "30px"
        }}
      >
        Live Cloud Resource Monitoring
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(320px,1fr))",
          gap: "20px"
        }}
      >

        {servers.map(server => {

          const health =
            Math.max(
              0,
              100 -
              (
                server.cpu * 0.6 +
                server.ram * 0.4
              )
            );

          return (

            <div
              key={server.id}
              style={{
                background:
                  "linear-gradient(135deg,#1e293b,#334155)",

                padding: "22px",

                borderRadius: "20px",

                boxShadow:
                  "0 10px 20px rgba(0,0,0,0.3)"
              }}
            >

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center"
                }}
              >

                <h3>
                  {server.name}
                </h3>

                <span
                  style={{
                    background:
                      server.cpu > 80
                        ? "#ef4444"
                        : server.cpu > 60
                        ? "#f59e0b"
                        : "#22c55e",

                    padding:
                      "6px 14px",

                    borderRadius:
                      "20px",

                    fontSize:
                      "12px"
                  }}
                >
                  {
                    server.cpu > 80
                      ? "CRITICAL"
                      : server.cpu > 60
                      ? "WARNING"
                      : "HEALTHY"
                  }
                </span>

              </div>

              <div
                style={{
                  marginTop: "18px"
                }}
              >

                <p>
                  CPU Usage
                </p>

                <div
                  style={{
                    background:
                      "#475569",

                    height: "10px",

                    borderRadius:
                      "10px",

                    overflow:
                      "hidden"
                  }}
                >

                  <div
                    style={{
                      width:
                        `${server.cpu}%`,

                      height:
                        "100%",

                      background:
                        "#3b82f6",

                      transition:
                        "0.5s"
                    }}
                  />

                </div>

                <p
                  style={{
                    marginTop: "5px"
                  }}
                >
                  {server.cpu}%
                </p>

              </div>

              <div
                style={{
                  marginTop: "18px"
                }}
              >

                <p>
                  RAM Usage
                </p>

                <div
                  style={{
                    background:
                      "#475569",

                    height:"10px",

                    borderRadius:
                      "10px",

                    overflow:
                      "hidden"
                  }}
                >

                  <div
                    style={{
                      width:
                        `${server.ram}%`,

                      height:
                        "100%",

                      background:
                        "#22c55e",

                      transition:
                        "0.5s"
                    }}
                  />

                </div>

                <p
                  style={{
                    marginTop:"5px"
                  }}
                >
                  {server.ram}%
                </p>

              </div>

              <div
                style={{
                  marginTop:"18px"
                }}
              >
                <p>
                  Requests
                </p>

                <h2>
                  {server.requests}
                </h2>
              </div>

              <div
                style={{
                  marginTop:"18px"
                }}
              >
                <p>
                  Health Score
                </p>

                <h2>
                  {health.toFixed(0)}
                  /100
                </h2>
              </div>

            </div>

          );

        })}

      </div>

    </div>
  );
}

export default Servers;