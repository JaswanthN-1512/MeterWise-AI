import hashlib

from fastapi import Request

from app.core.config import settings


def get_client_ip(request: Request) -> str:
    """Extract verified client IP without trusting spoofable leftmost X-Forwarded-For hops.

    When `trusted_proxy_count <= 0` (direct connections or local dev), proxy headers are
    ignored completely and `request.client.host` is returned. When behind N trusted proxies
    (e.g. Render load balancer with `TRUSTED_PROXY_COUNT=1`), the Nth hop from the right of
    `X-Forwarded-For` is extracted so client-prepended headers cannot spoof the identity.
    """
    peer_ip = request.client.host if request.client and request.client.host else "unknown"
    proxy_count = settings.trusted_proxy_count
    if proxy_count <= 0:
        return peer_ip

    forwarded_for = request.headers.get("x-forwarded-for")
    if not forwarded_for:
        return peer_ip

    hops = [part.strip() for part in forwarded_for.split(",") if part.strip()]
    if len(hops) >= proxy_count:
        return hops[-proxy_count]
    return peer_ip


def hash_client_ip(ip_address: str) -> str:
    """One-way SHA-256 hash so raw visitor IP addresses are never persisted."""
    return hashlib.sha256(ip_address.encode("utf-8")).hexdigest()
