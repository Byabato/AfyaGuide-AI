"""Controlled document-ingestion scaffold."""


def readiness_message() -> str:
    """Describe the current, deliberately non-operational pipeline state."""
    return "Ingestion scaffold ready; source processing is not implemented."
