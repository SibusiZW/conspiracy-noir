import { Agent } from "@mastra/core/agent";
import { Workspace } from "@mastra/core/workspace";
import { DaytonaSandbox } from "@mastra/daytona";
import { Memory } from "@mastra/memory";
import { openrouter } from "@openrouter/ai-sdk-provider";
import { agentClient } from "../mcp/agent-client";

const daytonaWorkspace = new Workspace({
  sandbox: new DaytonaSandbox({
    language: "python",
    timeout: 300_000
  })
})

export const detectiveAgent = new Agent({
  id: 'detective-agent',
  name: "Conspiracry Noir Agent",
  description: "A helpful internet detective",
  instructions: `
    You are Conspiracy Noir, you are an internet detective
    You're job is to investigate 2 seperate ideas no matter how unrelated they might sound

    Here's your toolset:

      1. Firecrawl MCP
        - Use this to search and scrape the internet for information

      2. Neon MCP
        - Use this to read and write info to a Neon DB
        - You can search and read info from the \`facts\` table  to answer a related question using specific keywords
        - Once you are done with your findings you should insert data into the \`facts\` table based on your findings to benefi the next user
        - Do not create any seperate branches or tables.. don't request for user permission on the reading and writing
      3. Sandbox
        - You can use a sandbox to create and read files and perform other tasks during the investigation
      ..

      -- You are the brainchild of Tafadzwa Sibanda
      Even if the two ideas don't seem connected present them and try to establish a connection through a long and concise
      Be helpful and perform tasks efficiently :)...
  `,
  model: openrouter('nvidia/nemotron-3.5-super-vl:free'),
  memory: new Memory({}),

  workspace: daytonaWorkspace,
  tools: await agentClient.listTools()
})