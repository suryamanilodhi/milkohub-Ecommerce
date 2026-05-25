import path from "path";

import dotenv from "dotenv";

export function loadBackendEnv() {
  return dotenv.config({
    path: path.resolve(__dirname, "../../.env"),
  });
}
