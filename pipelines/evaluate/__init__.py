"""Versioned evaluation scaffold."""


def readiness_message(report: bool = False) -> str:
    """Describe the current, deliberately non-operational evaluation state."""
    artifact = "report" if report else "runner"
    return f"Evaluation {artifact} scaffold ready; metrics are not implemented."
