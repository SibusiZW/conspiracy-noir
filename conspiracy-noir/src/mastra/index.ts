import { Mastra } from "@mastra/core";
import { LibSQLStore } from "@mastra/libsql";
import { detectiveAgent } from "./agents/agent";

export const mastra = new Mastra({
  agents: { detectiveAgent },
  storage: new LibSQLStore({
    id: 'agent-storage',
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!
  })
})