const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

let servers = [
  {
    id: 1,
    name: "Server A",
    cpu: 35,
    ram: 40,
    requests: 150
  },
  {
    id: 2,
    name: "Server B",
    cpu: 55,
    ram: 60,
    requests: 250
  },
  {
    id: 3,
    name: "Server C",
    cpu: 20,
    ram: 25,
    requests: 100
  }
];

function generateTraffic() {
  servers.forEach(server => {
    server.cpu = Math.floor(Math.random() * 100);
    server.ram = Math.floor(Math.random() * 100);
    server.requests = Math.floor(Math.random() * 1000);
  });
}

setInterval(generateTraffic, 3000);

app.get("/", (req, res) => {
  res.send("Cloud Optimizer Backend Running");
});

app.get("/servers", (req, res) => {
  res.json(servers);
});

app.get("/optimize", (req, res) => {

  const leastLoadedServer = servers.reduce((prev, curr) =>
    prev.cpu < curr.cpu ? prev : curr
  );

  res.json({
    success: true,
    message: "Traffic redirected successfully",
    targetServer: leastLoadedServer.name,
    cpu: leastLoadedServer.cpu
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});