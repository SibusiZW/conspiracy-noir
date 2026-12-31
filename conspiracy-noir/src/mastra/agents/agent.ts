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
  instructions: "You are a helpful assistant",
  model: openrouter('nvidia/nemotron-3.5-super-vl:free'),
  memory: new Memory({}),

  workspace: daytonaWorkspace,
  tools: await agentClient.listTools()
})