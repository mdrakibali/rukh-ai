"""Bounded asynchronous HTTP transport for DeepSeek chat completions."""
from __future__ import annotations

import asyncio
from typing import Any

import httpx

DEEPSEEK_ENDPOINT = "https://api.deepseek.com/chat/completions"
MAX_RESPONSE_BYTES = 1_048_576


class ResponseTooLarge(ValueError):
    pass


async def post_deepseek_chat(
    payload: dict[str, Any], api_key: str, timeout_seconds: float,
    transport: httpx.AsyncBaseTransport | None,
) -> httpx.Response:
    # An HTTP read timeout alone resets on every keep-alive chunk. This deadline
    # covers the connection, headers, and entire body even if bytes keep arriving.
    async with asyncio.timeout(timeout_seconds):
        async with httpx.AsyncClient(
            timeout=httpx.Timeout(timeout_seconds, connect=min(5.0, timeout_seconds)),
            transport=transport, follow_redirects=False,
        ) as client:
            async with client.stream(
                "POST", DEEPSEEK_ENDPOINT,
                headers={"Authorization": f"Bearer {api_key}", "Accept": "application/json"},
                json=payload,
            ) as response:
                if response.status_code != 200:
                    # Status and retry metadata suffice; never retain provider
                    # error bodies, which may echo request content.
                    headers = {}
                    if response.headers.get("retry-after"):
                        headers["retry-after"] = response.headers["retry-after"]
                    return httpx.Response(response.status_code, headers=headers)
                body = bytearray()
                async for chunk in response.aiter_bytes():
                    if len(body) + len(chunk) > MAX_RESPONSE_BYTES:
                        raise ResponseTooLarge()
                    body.extend(chunk)
                # aiter_bytes already decoded content encodings such as gzip.
                return httpx.Response(response.status_code, content=bytes(body))
