from pipelines.evaluate import readiness_message


def test_evaluation_scaffold_is_explicit() -> None:
    assert "not implemented" in readiness_message()
