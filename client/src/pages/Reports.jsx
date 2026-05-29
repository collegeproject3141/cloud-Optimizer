import { jsPDF } from "jspdf";
import { useCloud } from "../context/CloudContext";

function Reports() {

  const { servers } = useCloud();

  const generateReport = () => {

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text(
      "Cloud Resource Optimization Report",
      20,
      20
    );

    doc.setFontSize(12);

    doc.text(
      `Generated: ${new Date().toLocaleString()}`,
      20,
      35
    );

    let y = 55;

    servers.forEach(server => {

      doc.text(
        `${server.name}`,
        20,
        y
      );

      doc.text(
        `CPU: ${server.cpu}%`,
        70,
        y
      );

      doc.text(
        `RAM: ${server.ram}%`,
        110,
        y
      );

      doc.text(
        `Requests: ${server.requests}`,
        150,
        y
      );

      y += 12;

    });

    doc.save(
      "Cloud_Optimization_Report.pdf"
    );
  };

  const cardStyle = {
    background:
      "linear-gradient(135deg,#1e293b,#334155)",

    padding: "25px",

    borderRadius: "20px",

    boxShadow:
      "0 10px 25px rgba(0,0,0,0.3)"
  };

  return (
    <div>

      <h1
        style={{
          fontSize:"34px",
          marginBottom:"5px"
        }}
      >
        Reports Center
      </h1>

      <p
        style={{
          color:"#94a3b8",
          marginBottom:"30px"
        }}
      >
        Infrastructure Analysis &
        Export Management
      </p>

      <div style={cardStyle}>

        <h2>
          Available Reports
        </h2>

        <div
          style={{
            display:"grid",
            gap:"15px",
            marginTop:"20px"
          }}
        >

          <div>
            📊 Infrastructure Health Report
          </div>

          <div>
            ⚡ CPU Utilization Report
          </div>

          <div>
            🌐 Load Balancing Report
          </div>

          <div>
            🤖 AI Prediction Report
          </div>

          <div>
            🚨 Critical Alerts Report
          </div>

        </div>

        <button
          onClick={generateReport}
          style={{
            marginTop:"30px",

            padding:
              "14px 24px",

            border:"none",

            borderRadius:
              "12px",

            background:
              "#3b82f6",

            color:"white",

            cursor:"pointer",

            fontSize:"16px"
          }}
        >
          Download PDF Report
        </button>

      </div>

    </div>
  );
}

export default Reports;