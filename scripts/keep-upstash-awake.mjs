const url = process.env.KV_REST_API_URL;
const token = process.env.KV_REST_API_TOKEN;

if (!url || !token) {
  throw new Error("KV_REST_API_URL and KV_REST_API_TOKEN are required.");
}

const response = await fetch(url, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify(["PING"]),
});

if (!response.ok) {
  throw new Error(`Upstash ping failed with HTTP ${response.status}.`);
}

const result = await response.json();
if (result.result !== "PONG") {
  throw new Error("Upstash returned an unexpected response to PING.");
}

console.log("Upstash Redis ping successful.");
