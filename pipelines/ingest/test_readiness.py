from pipelines.ingest import readiness_message


def test_ingestion_scaffold_is_explicit() -> None:
    assert "not implemented" in readiness_message()
