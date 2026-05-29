function Settings() {
  return (
    <div>

      <h1
        style={{
          fontSize:"34px",
          marginBottom:"5px"
        }}
      >
        System Settings
      </h1>

      <p
        style={{
          color:"#94a3b8",
          marginBottom:"30px"
        }}
      >
        Cloud Platform Configuration
      </p>

      <div
        style={{
          display:"grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap:"20px"
        }}
      >

        <div
          style={{
            background:
              "linear-gradient(135deg,#1e293b,#334155)",
            padding:"25px",
            borderRadius:"20px"
          }}
        >
          <h3>Alert Threshold</h3>
          <h1>80%</h1>
          <p>CPU utilization warning level</p>
        </div>

        <div
          style={{
            background:
              "linear-gradient(135deg,#1e293b,#334155)",
            padding:"25px",
            borderRadius:"20px"
          }}
        >
          <h3>Refresh Interval</h3>
          <h1>3 sec</h1>
          <p>Real-time monitoring frequency</p>
        </div>

        <div
          style={{
            background:
              "linear-gradient(135deg,#1e293b,#334155)",
            padding:"25px",
            borderRadius:"20px"
          }}
        >
          <h3>AI Prediction Engine</h3>
          <h1>Enabled</h1>
          <p>Forecasting system status</p>
        </div>

      </div>

    </div>
  );
}

export default Settings;