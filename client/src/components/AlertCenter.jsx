import { useCloud } from "../context/CloudContext";

function AlertCenter() {

  const { servers } = useCloud();

  const alerts = [];

  servers.forEach((server) => {

    if (server.cpu > 80) {
      alerts.push(
        `🔴 ${server.name} CPU Critical (${server.cpu}%)`
      );
    }

    if (server.ram > 75) {
      alerts.push(
        `🟠 ${server.name} RAM Warning (${server.ram}%)`
      );
    }

  });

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
      <h2>🚨 Alert Center</h2>

      {alerts.length === 0 ? (
        <p>✅ No Active Alerts</p>
      ) : (
        alerts.map((alert, index) => (
          <p key={index}>{alert}</p>
        ))
      )}

    </div>
  );
}

export default AlertCenter;