import { useState } from "react";

function LoadBalancer() {

  const [algorithm, setAlgorithm] =
    useState("Least Connections");

  const [optimized, setOptimized] =
    useState(false);

  const optimize = () => {
    setOptimized(false);

    setTimeout(() => {
      setOptimized(true);
    }, 1000);
  };

  return (
    <div>

      <h1
        style={{
          fontSize: "34px",
          marginBottom: "5px"
        }}
      >
        Intelligent Load Balancer
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "30px"
        }}
      >
        Dynamic Traffic Distribution Engine
      </p>

      <div
        style={{
          background:
            "linear-gradient(135deg,#1e293b,#334155)",

          padding: "30px",

          borderRadius: "20px",

          boxShadow:
            "0 10px 25px rgba(0,0,0,0.3)"
        }}
      >

        <h3>
          Load Balancing Algorithm
        </h3>

        <select
          value={algorithm}
          onChange={(e) =>
            setAlgorithm(e.target.value)
          }
          style={{
            padding: "12px",
            borderRadius: "10px",
            width: "300px",
            marginTop: "10px"
          }}
        >
          <option>
            Round Robin
          </option>

          <option>
            Weighted Round Robin
          </option>

          <option>
            Least Connections
          </option>

          <option>
            IP Hash
          </option>
        </select>

        <div
          style={{
            marginTop: "25px"
          }}
        >

          <h3>
            Current Strategy
          </h3>

          <p>
            {algorithm}
          </p>

        </div>

        <div
          style={{
            marginTop: "25px"
          }}
        >

          <h3>
            Optimization Efficiency
          </h3>

          <h1
            style={{
              color: "#22c55e"
            }}
          >
            91%
          </h1>

        </div>

        <div
          style={{
            marginTop: "25px"
          }}
        >

          <h3>
            Active Target Server
          </h3>

          <p>
            Europe-West
          </p>

        </div>

        <button
          onClick={optimize}
          style={{
            marginTop: "30px",

            padding:
              "14px 24px",

            border: "none",

            borderRadius:
              "12px",

            background:
              "#3b82f6",

            color: "white",

            cursor: "pointer",

            fontSize: "16px"
          }}
        >
          Run Optimization
        </button>

        {optimized && (

          <div
            style={{
              marginTop: "25px",

              background:
                "#0f172a",

              padding: "20px",

              borderRadius:
                "12px"
            }}
          >

            <h3
              style={{
                color: "#22c55e"
              }}
            >
              Optimization Complete
            </h3>

            <p>
              Traffic successfully
              redistributed.
            </p>

            <p>
              CPU Load Reduced:
              12%
            </p>

            <p>
              New Primary Server:
              Europe-West
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default LoadBalancer;