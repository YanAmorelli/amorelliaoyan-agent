import uvicorn
import logging
from dotenv import load_dotenv
from google.adk.cli.fast_api import get_fast_api_app

load_dotenv()

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s | %(levelname)s | %(name)s | %(message)s'
)

app = get_fast_api_app(
    agents_dir=".",
    session_service_uri=None,
    artifact_service_uri=None,
    memory_service_uri=None,
    eval_storage_uri=None,
    allow_origins=["*"],
    web=True,
    trace_to_cloud=False,
    a2a=False,
    host="0.0.0.0",
    port=8080,
    reload_agents=False,
)
uvicorn.run(app, host="0.0.0.0", port=8080)