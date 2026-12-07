import os

os.environ.setdefault("MONGO_URL", "mongodb://127.0.0.1:27017")
os.environ.setdefault("DB_NAME", "ebook_family_test")
os.environ.setdefault("EMERGENT_LLM_KEY", "test-placeholder")

from routers.assistant import _catalog_block, _recommend


def test_recommendation_prioritizes_matching_age_and_category():
    docs = [
        {
            "id": "little",
            "title": "A Floresta dos Sonhos",
            "category": "Infantil (0-5)",
            "age_range": "3 a 5 anos",
            "featured": False,
            "price": 19.9,
        },
        {
            "id": "teen",
            "title": "Mistério na Cidade",
            "category": "Aventuras Juvenis",
            "age_range": "10 a 14 anos",
            "featured": True,
            "price": 29.9,
        },
    ]

    result = _recommend(docs, "Quero um livro infantil para criança de 4 anos", "")

    assert result
    assert result[0]["id"] == "little"


def test_recommendation_falls_back_to_featured_when_no_match():
    docs = [
        {"id": "regular", "title": "Livro comum", "category": "Contos (6-10)", "age_range": "6 a 10 anos", "featured": False},
        {"id": "featured", "title": "Destaque da estante", "category": "Guia para Pais", "age_range": "Adultos", "featured": True},
    ]

    result = _recommend(docs, "Quero um assunto que não existe no catálogo", "")

    assert [item["id"] for item in result] == ["featured"]


def test_catalog_summary_uses_only_catalog_fields():
    result = _catalog_block([
        {"title": "Livro de teste", "category": "Infantil", "age_range": "4 a 6 anos", "price": 12.5, "synopsis": "Uma história curta."}
    ])

    assert "Livro de teste" in result
    assert "R$ 12,50" in result
