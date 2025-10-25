import os
from google.adk.agents import Agent
from google.adk.models.lite_llm import LiteLlm

from .prompts import host_agent as host_agent_prompt

host_agent = Agent(
    name = "host_agent",
    model = LiteLlm(
        model=os.getenv("MODEL_NAME"),
        api_base=os.getenv("MODEL_BASE_URL")
    ),
    description = host_agent_prompt.description,
    instruction = host_agent_prompt.instruction,
)

root_agent = host_agent