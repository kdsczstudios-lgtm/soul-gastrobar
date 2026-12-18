// AGENDA DE SHOWS — o dono atualiza este arquivo (ou pela aba Agenda do editor).
// Cada show: data (AAAA-MM-DD), hora (HH:MM), atracao, estilo.
// Opcional: foto ("img/bandas/nome.webp"), video ("video/nome.webm", curto, sem som, até ~8 MB),
// sobre (um texto curto sobre a banda) e ingresso (link do Sympla).
// O próximo show aparece no topo do site com a foto ou o vídeo da banda e o nome dela.
// Shows com data passada somem sozinhos. A faixa da agenda mostra os 6 próximos.
window.SOUL_AGENDA = [
  { data: "2026-12-15", hora: "19:30", atracao: "Gu Ferreira", estilo: "Brasilidades", foto: "img/bandas/gu-ferreira.webp" },
  { data: "2026-12-16", hora: "19:30", atracao: "Renata & Talita", estilo: "Sertanejo", foto: "img/bandas/renata-e-talita.webp" },
  { data: "2026-12-17", hora: "19:30", atracao: "Banda Outs", estilo: "Pop rock", foto: "img/bandas/outs-dez.webp" },
  { data: "2026-12-18", hora: "19:30", atracao: "Samoa", estilo: "Brasilidades", foto: "img/bandas/samoa.webp" },
  { data: "2026-12-19", hora: "19:00", atracao: "Night Fever Ho ho ho", estilo: "DJs e classic rock", foto: "img/bandas/night-fever.webp", sobre: "Luizinho & Marcelo Boto convidam: DJ Vinicius Leme, banda Oldway (classic rock) e DJ Marcelo Boto. Com a 99 FM." }
];

// Foto ou vídeo do topo quando não há show marcado (de preferência uma banda no palco do Soul).
window.SOUL_PALCO_PADRAO = { foto: "img/bandas/old-is-cool.webp", video: "" };

// GALERIA — fotos que passam em sequência na seção "Uma noite no Soul", na ordem do "quadro".
window.SOUL_GALERIA = [
  { quadro: 1, foto: "img/galeria/drink-balcao.webp", legenda: "Drink sendo servido no balcão do Soul" },
  { quadro: 2, foto: "img/galeria/steak-tartare.webp", legenda: "Steak tartare com Aperol Spritz, sobre o jogo americano do Soul" },
  { quadro: 3, foto: "img/galeria/torresmo.webp", legenda: "Torresmo de rolo com gin tônica" },
  { quadro: 4, foto: "img/galeria/bolovo-chopp.webp", legenda: "Bolovo de carne de panela com chopp na taça do Soul" },
  { quadro: 5, foto: "img/galeria/entrada-aperol.webp", legenda: "Entrada da casa com Aperol Spritz" },
  { quadro: 6, foto: "img/galeria/aniversario.webp", legenda: "Aniversário comemorado no Soul" }
];

// RÉVEILLON — aviso que desliza pela esquerda depois da primeira rolagem. Para tirar do site, deixe ativo: false.
window.SOUL_REVEILLON = { ativo: true, ate: "2026-12-31", foto: "img/galeria/reveillon-2027.webp" };
