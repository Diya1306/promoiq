import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [msg, setMsg] = useState("Loading...");

  useEffect(() => {
    axios
        .get("http://localhost:8081/api/health")
        .then((res) => setMsg(res.data.status))
        .catch(() => setMsg("Backend not reachable"));
  }, []);

  return <h1>PromoIQ: {msg}</h1>;
}

export default App;