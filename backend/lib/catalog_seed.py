"""Idempotent starter catalog for titles found in the owner's GitHub repositories.

This creates catalog entries only; it does not claim that PDF files were verified.
Existing records (including configured checkout URLs) are never overwritten.
"""
import logging
import uuid
from datetime import datetime, timezone

from lib.db import db

logger = logging.getLogger(__name__)

COVERS = "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/"

# Titles and cover filenames were matched against the owner's public cover repository.
# Entries without a cover were retained from the previously requested store catalog.
CATALOG = [
    ("A Bíblia que Você Não Leu", "Valores & Família", "A-Biblia-que-voce-nao-leu.jpg"),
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
    ("101 Sucos Detox", "Saúde & Bem-estar", "101-sucos-detox-cover.jpg"),
    ("21 Dias", "Desenvolvimento pessoal", "21-dias.jpg"),
    ("40 Dias com Deus", "Espiritualidade", "40-dias.jpg"),
    ("A Sutil Arte de Ligar", "Desenvolvimento pessoal", "A-Sutil-Arte-de-Ligar.jpg"),
    ("A Tríade do Tempo", "Desenvolvimento pessoal", "A-tríade-do-tempo.jpg"),
    ("Armadura de Deus", "Espiritualidade", "Armadura-de-deus.jpg"),
    ("Foco", "Desenvolvimento pessoal", "Foco.jpg"),
    ("Força para Recomeçar", "Desenvolvimento pessoal", "forcas-para-recomecar.jpg"),
    ("Liderança com Propósito", "Desenvolvimento pessoal", "liderança-com-propósito.jpg"),
    ("Limite Zero", "Desenvolvimento pessoal", "limite-zero.jpg"),
    ("Mindset", "Desenvolvimento pessoal", "Mindset.jpg"),
    ("Nunca Pare de Aprender", "Desenvolvimento pessoal", "Nunca-pare-de-aprender.jpg"),
    ("O Código Secreto", "Desenvolvimento pessoal", "O-código-secreto.jpg"),
    ("O Poder da Oração", "Espiritualidade", "o-poder-da-oração.jpg"),
    ("Os 5 Princípios", "Desenvolvimento pessoal", "os 5 Princípios.jpg"),
    ("Os Pré-Sócrates", "Filosofia", "Os-Pré-Sócrates.jpg"),
    ("Parábolas de Jesus", "Espiritualidade", "parábolas-de-Jesus.jpg"),
    ("PNL", "Desenvolvimento pessoal", "pnl-cover-q70.jpg"),
    ("Porque Fazemos o que Fazemos", "Desenvolvimento pessoal", "porque fazemos o que fazemos.jpg"),
    ("Salmos", "Espiritualidade", "salmos-capa.jpg"),
    ("Viver em Paz para Morrer em Paz", "Desenvolvimento pessoal", "viver-em-paz-para-morrer-em-paz.jpg"),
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
