import app from "./app";
import { env } from "./config/env";

app.listen(env.PORT, () => {
  const base = env.APP_BASE_URL ?? `http://0.0.0.0:${env.PORT}`;
  console.log(`Backend API running on ${base}`);
});
