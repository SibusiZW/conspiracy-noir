import { Agent } from "@mastra/core/agent";
import { openrouter } from "@openrouter/ai-sdk-provider";

export const detectiveAgent = new Agent({
  id: 'detective-agent',
  name: "Conspiracry Noir Agent",
  description: "A helpful internet detective",
  instructions: "You are a helpful assistant",
  model: openrouter('nvidia/nemotron-3.5-super-vl:free')
})