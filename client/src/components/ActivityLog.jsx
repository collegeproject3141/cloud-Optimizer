function ActivityLog() {
  const logs = [
    "Traffic spike detected",
    "Load redistribution completed",
    "AI prediction generated",
    "Resource optimization completed",
    "Server health analysis completed"
  ];

  return (
    <div
      style={{
        background: "#1e293b",
        color: "white",
        padding: "20px",
        borderRadius: "16px",
        marginTop: "25px"
      }}
    >
      <h2>System Activity Log</h2>

      {logs.map((log, index) => (
        <p key={index}>
          {new Date().toLocaleTimeString()} - {log}
        </p>
      ))}
    </div>
  );
}

export default ActivityLog;