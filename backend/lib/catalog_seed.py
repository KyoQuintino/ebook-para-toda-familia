"""Idempotent starter catalog for titles found in the owner's GitHub repositories.

This creates catalog entries only; it does not claim that the PDF files were verified.
Existing records (including configured checkout URLs) are never overwritten.
"""
import logging
import uuid
from datetime import datetime, timezone

from lib.db import db

logger = logging.getLogger(__name__)

COVERS = "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/"

CATALOG = [
    ("A Bíblia que Você Não Leu", "Valores & Família", "A-biblia-que-voce-nao-leu.jpg"),
    ("A Paz do Diabo", "Desenvolvimento pessoal", None),
    ("Detox Perfeito", "Saúde & Bem-estar", None),
    ("Ensinando a Criança a Orar", "Infantil (0-5)", None),
    ("Saia do Caixão", "Desenvolvimento pessoal", "sai-do-caixao.jpg"),
    ("Antimedo", "Desenvolvimento pessoal", "antimedo.jpg"),
    ("Como Fazer Amigos e Influenciar Pessoas", "Desenvolvimento pessoal", "como-fazer-amigos-e-influenciar.jpg"),
    ("Quebrando o Hábito", "Desenvolvimento pessoal", None),
    ("100 Sucos com Poderes Medicinais", "Saúde & Bem-estar", "100-sucos-medicinas.jpg"),
    ("As 7 Leis Espirituais", "Espiritualidade", "As-7-Leis-Espirituais.jpg"),
    ("O Corpo Fala", "Desenvolvimento pessoal", None),
    ("Mentes Brilhantes", "Desenvolvimento pessoal", "mentes-brilhantes.jpg"),
    ("A Arte da Guerra", "Desenvolvimento pessoal", "A-arte-da-guerra-Nicolau.jpg"),
    ("Mais Esperto que o Diabo", "Desenvolvimento pessoal", "mais-esperto-que-o-diabo.jpg"),
    ("Você Pode Curar Sua Vida", "Desenvolvimento pessoal", "Você-pode-curar-sua-vida.jpg"),
    ("Lei da Atração", "Desenvolvimento pessoal", "Lei-da-atração.jpg"),
    ("10 Sucos Detox", "Saúde & Bem-estar", "10 Sucos.jpg"),
]

async def seed_catalog() -> None:
    now = datetime.now(timezone.utc)
    inserted = 0
    for title, category, cover_file in CATALOG:
        if await db.ebooks.find_one({"title": title}, {"_id": 1}):
            continue
        cover_url = COVERS + cover_file.replace(" ", "%20") if cover_file else ""
        await db.ebooks.insert_one({
            "id": str(uuid.uuid4()),
            "title": title,
            "author": "E-book para toda família",
            "category": category,
            "age_range": "",
            "synopsis": "Título identificado nos repositórios GitHub. Arquivo completo e conteúdo ainda precisam ser validados.",
            "description": "Cadastro inicial do catálogo. O arquivo do e-book e o link de pagamento serão confirmados antes da venda.",
            "pages": 0,
            "file_format": "Arquivo digital em validação",
            "price": 29.90,
            "cover_url": cover_url,
            "hotmart_url": "",
            "featured": False,
            "views": 0,
            "clicks": 0,
            "created_at": now,
        })
        inserted += 1
    logger.info("Catalog seed: %s new titles added", inserted)
