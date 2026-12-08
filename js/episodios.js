/* =========================================================
   EPISÓDIOS DA CARTEIRA PÚBLICA
   Este ficheiro é escrito pela admin (ou pelo painel), no computador do Hugo.
   Está em .js (e não .json) para o site abrir também com duplo clique.

   Campos:
   - fase:      "origem" ou "semanal"
   - etiqueta:  o texto pequeno do cartão ("Origem · 1 de 3")
   - estado:    "no-ar" (tem link) ou "em-breve"
   - link:      endereço do YouTube Shorts (ou do post no Instagram)
   - valor / variacao: só nas atualizações semanais (dólares, Bybit)
   ========================================================= */
window.EPISODIOS = [
  {
    "id": "origem-1",
    "fase": "origem",
    "etiqueta": "Origem · 1 de 3",
    "titulo": "25 dólares ao domingo",
    "duracao": "0:35",
    "estreia": "2026-10-12",
    "resumo": "Em 2022 comecei a comprar 25 dólares de Bitcoin todos os domingos. E mostrei cada compra nos stories, semanas em perda incluídas.",
    "imagem": "img/origem-1.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/e50iyaMnfJs"
  },
  {
    "id": "origem-2",
    "fase": "origem",
    "etiqueta": "Origem · 2 de 3",
    "titulo": "De 3.310 a 10.500",
    "duracao": "0:33",
    "estreia": "2026-10-14",
    "resumo": "Três anos de compras semanais, sem falhar um domingo. Quanto foi investido e quanto passou a valer.",
    "imagem": "img/origem-2.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/JsqUB70eFds"
  },
  {
    "id": "origem-3",
    "fase": "origem",
    "etiqueta": "Origem · 3 de 3",
    "titulo": "A viragem",
    "duracao": "0:34",
    "estreia": "2026-10-16",
    "resumo": "Em 2025 deixei de comprar todos os domingos e passei a fazer trading. Como a carteira é gerida hoje.",
    "imagem": "img/origem-3.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/kO_oqH-9Uzw"
  },
  {
    "id": "atualizacao-1",
    "fase": "semanal",
    "etiqueta": "Atualização 1",
    "titulo": "O ponto de partida",
    "duracao": "",
    "estreia": "2026-10-19",
    "resumo": "A primeira segunda-feira: o valor da carteira hoje e o que está aberto.",
    "imagem": "img/atualizacao-1.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/KyDLwdpfziw",
    "valor": 15627,
    "variacao": null
  },
  {
    "id": "atualizacao-2",
    "fase": "semanal",
    "etiqueta": "Atualização 2",
    "titulo": "Semana 2",
    "duracao": "1:22",
    "estreia": "2026-10-26",
    "resumo": "O valor da carteira nesta segunda-feira e como correu a semana.",
    "imagem": "img/atualizacao-2.webp",
    "estado": "no-ar",
    "link": "https://www.youtube.com/shorts/rVoNLIXQ04g",
    "valor": 15021,
    "variacao": -3.88
  },
  {
    "id": "atualizacao-3",
    "fase": "semanal",
    "etiqueta": "Atualização 3",
    "titulo": "Semana 3",
    "duracao": "",
    "estreia": "2026-11-02",
    "resumo": "",
    "imagem": "img/atualizacao-3.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/i6HmKBbuvfQ",
    "valor": 15039,
    "variacao": 0.12
  },
  {
    "id": "atualizacao-4",
    "fase": "semanal",
    "etiqueta": "Atualização 4",
    "titulo": "Semana 4",
    "duracao": "",
    "estreia": "2026-11-09",
    "resumo": "",
    "imagem": "img/atualizacao-4.webp",
    "estado": "no-ar",
    "link": "https://www.youtube.com/shorts/_pcnPnBt6TQ",
    "valor": 14587,
    "variacao": -3.01
  },
  {
    "id": "atualizacao-5",
    "fase": "semanal",
    "etiqueta": "Atualização 5",
    "titulo": "Semana 5",
    "duracao": "1:20",
    "estreia": "2026-11-17",
    "resumo": "Menos 2,2 % na semana. Os dados on-chain avisam que podem vir mais quedas, por isso não comprei: onde entro em long e onde procuro shorts.",
    "imagem": "img/atualizacao-5.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/qjd67IQd5rg",
    "valor": 14265,
    "variacao": -2.21
  },
  {
    "id": "atualizacao-6",
    "fase": "semanal",
    "etiqueta": "Atualização 6",
    "titulo": "Semana 6",
    "duracao": "2:32",
    "estreia": "2026-11-23",
    "resumo": "Mais 0,34 % na semana. O preço foi buscar liquidez no semanal e abri um long com 5 % da carteira. Hoje rompeu para cima com volume: pode ser um fundo de médio ou longo prazo.",
    "imagem": "img/atualizacao-6.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/snTMMiroZAk",
    "valor": 14313,
    "variacao": 0.34
  },
  {
    "id": "atualizacao-7",
    "fase": "semanal",
    "etiqueta": "Atualização 7",
    "titulo": "Semana 7",
    "duracao": "1:44",
    "estreia": "2026-12-01",
    "resumo": "Menos 0,6 % na semana, com uma trade que saiu a zero. 10 de 14 indicadores on-chain estão em zona de fundo: ainda não comprei, mas estou atento para comprar, só com confirmação e stop.",
    "imagem": "img/atualizacao-7.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/A8YF7SXS2_I",
    "valor": 14226.76,
    "variacao": -0.6
  },
  {
    "id": "atualizacao-8",
    "fase": "semanal",
    "etiqueta": "Atualização 8",
    "titulo": "Semana 8",
    "duracao": "0:59",
    "estreia": "2026-12-08",
    "resumo": "Menos 3,3 % na semana. Desde 15/10, o Bitcoin caiu 41 % e a carteira 15 %: hoje compra 0,29 BTC, mais 45 % do que no máximo (0,20 BTC).",
    "imagem": "img/atualizacao-8.webp",
    "estado": "no-ar",
    "link": "https://youtube.com/shorts/KVpRZcVExw0",
    "valor": 13752.24,
    "variacao": -3.3
  }
];
