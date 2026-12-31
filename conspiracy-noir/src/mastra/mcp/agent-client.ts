import { MCPClient } from "@mastra/mcp";

export const agentClient = new MCPClient({
    id: 'detective-client',

    servers: {
        firecrawl: {
            url: new URL("https://mcp.firecrawl.dev/v2/mcp"),
            requestInit: {
                headers: {
                    Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY!}`
                }
            }
        },

        neon: {
            url: new URL("https://mcp.neon.tech/mcp?projectId=cool-recipe-43013513"),
            requestInit: {
                headers: {
                    Authorization: `Bearer ${process.env.NEON_API_KEY!}`
                }
            }
        }
    }
})