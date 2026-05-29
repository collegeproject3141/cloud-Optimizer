function Topology() {

  const box = {
    background:
      "linear-gradient(135deg,#1e293b,#334155)",
    padding:"20px",
    borderRadius:"18px",
    minWidth:"180px",
    textAlign:"center",
    boxShadow:
      "0 10px 20px rgba(0,0,0,0.3)"
  };

  return (
    <div>

      <h1
        style={{
          fontSize:"34px"
        }}
      >
        Cloud Network Architecture
      </h1>

      <p
        style={{
          color:"#94a3b8",
          marginBottom:"30px"
        }}
      >
        Infrastructure Topology Visualization
      </p>

      <div
        style={{
          display:"flex",
          flexDirection:"column",
          alignItems:"center",
          gap:"20px"
        }}
      >

        <div style={box}>
          🌐 Internet Gateway
        </div>

        <div
          style={{
            height:"40px",
            width:"4px",
            background:"#3b82f6"
          }}
        />

        <div style={box}>
          ⚖ Intelligent Load Balancer
        </div>

        <div
          style={{
            display:"flex",
            gap:"25px",
            marginTop:"20px"
          }}
        >
          <div style={box}>
            🇺🇸 US-East
          </div>

          <div style={box}>
            🇪🇺 Europe-West
          </div>

          <div style={box}>
            🌏 Asia-South
          </div>
        </div>

        <div
          style={{
            display:"flex",
            gap:"25px",
            marginTop:"20px"
          }}
        >
          <div style={box}>
            🗄 Database Cluster
          </div>

          <div style={box}>
            ⚡ Cache Layer
          </div>

          <div style={box}>
            🤖 AI Prediction Engine
          </div>
        </div>

      </div>

    </div>
  );
}

export default Topology;