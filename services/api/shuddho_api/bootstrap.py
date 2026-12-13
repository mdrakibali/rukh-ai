from __future__ import annotations
import logging
import os
from pathlib import Path


ALLOWED_ORIGINS_ENV_VAR = "SHUDDHO_ALLOWED_ORIGINS"
logger = logging.getLogger("services.api.shuddho_api.app")

DEFAULT_ALLOWED_ORIGINS = [
    "http://127.0.0.1:5173",
    "http://localhost:5173",
    "https://shuddho-web-editor.vercel.app",
]


def _load_dotenv_file(path: Path) -> bool:
    if not path.is_file():
        return False
    loaded = False
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        if not key or key in os.environ:
            continue
        os.environ[key] = value.strip().strip('"').strip("'")
        loaded = True
    return loaded


def _parse_allowed_origins(value: str | None) -> list[str]:
    from urllib.parse import urlsplit

    allowed_origins = list(DEFAULT_ALLOWED_ORIGINS)
    if value is None or not value.strip():
        return allowed_origins

    for raw_origin in value.split(","):
        origin = raw_origin.strip()
        if not origin or origin == "*":
            continue
        try:
            parsed = urlsplit(origin)
            # Accessing port triggers urllib's validation of its syntax/range.
            _ = parsed.port
            valid = (
                parsed.scheme in {"http", "https"}
                and bool(parsed.hostname)
                and parsed.username is None
                and parsed.password is None
                and not parsed.netloc.endswith(":")
                and parsed.path in {"", "/"}
                and not any(char in origin for char in ("=", "?", "#", "*", "\\"))
                and not any(char.isspace() or ord(char) < 32 or ord(char) == 127 for char in origin)
            )
        except ValueError:
            valid = False
        if not valid:
            logger.warning("Ignoring malformed allowed origin item for %s", ALLOWED_ORIGINS_ENV_VAR)
            continue
        # Browsers serialize ASCII hosts in lowercase and omit default ports.
        # Preserve exact origin matching, including every non-default port.
        authority = parsed.netloc.lower() if parsed.netloc.isascii() else parsed.netloc
        if parsed.port is not None:
            host, _, _ = authority.rpartition(":")
            default_port = 443 if parsed.scheme == "https" else 80
            authority = host if parsed.port == default_port else f"{host}:{parsed.port}"
        normalized = f"{parsed.scheme}://{authority}"
        if normalized not in allowed_origins:
            allowed_origins.append(normalized)
    return allowed_origins
