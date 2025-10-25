FROM ghcr.io/astral-sh/uv:python3.13-trixie-slim

WORKDIR /app

COPY pyproject.toml README.md ./

RUN uv sync

COPY app/ ./app/
COPY main.py ./
COPY .env ./

# Set the entrypoint
CMD ["uv", "run", "main.py"]