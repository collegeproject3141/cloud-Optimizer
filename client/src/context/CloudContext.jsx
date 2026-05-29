import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const CloudContext = createContext();

const initialServers = [
  {
    id: 1,
    name: "US-East-1",
    cpu: 82,
    ram: 76,
    requests: 1240
  },
  {
    id: 2,
    name: "US-West-2",
    cpu: 34,
    ram: 45,
    requests: 820
  },
  {
    id: 3,
    name: "Europe-West",
    cpu: 61,
    ram: 59,
    requests: 990
  },
  {
    id: 4,
    name: "Asia-South",
    cpu: 88,
    ram: 81,
    requests: 1520
  },
  {
    id: 5,
    name: "Asia-East",
    cpu: 52,
    ram: 48,
    requests: 780
  },
  {
    id: 6,
    name: "Database Cluster",
    cpu: 67,
    ram: 73,
    requests: 1100
  }
];

export function CloudProvider({ children }) {

  const [servers, setServers] =
    useState(initialServers);

  useEffect(() => {

    const interval = setInterval(() => {

      setServers((prev) =>
        prev.map((server) => ({
          ...server,

          cpu: Math.max(
            10,
            Math.min(
              100,
              server.cpu +
                Math.floor(
                  Math.random() * 21
                ) -
                10
            )
          ),

          ram: Math.max(
            10,
            Math.min(
              100,
              server.ram +
                Math.floor(
                  Math.random() * 15
                ) -
                7
            )
          ),

          requests: Math.max(
            100,
            server.requests +
              Math.floor(
                Math.random() * 400
              ) -
              200
          )
        }))
      );

    }, 3000);

    return () =>
      clearInterval(interval);

  }, []);

  return (
    <CloudContext.Provider
      value={{
        servers,
        setServers
      }}
    >
      {children}
    </CloudContext.Provider>
  );
}

export function useCloud() {
  return useContext(CloudContext);
}