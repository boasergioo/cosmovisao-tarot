export const spreadTypes = {
  single: {
    id: "single",
    name: "Carta Unica",
    shortName: "Carta Unica",
    cardCount: 1,
    credits: 1,
    description: "Para perguntas rapidas e reflexoes do dia.",
    positions: ["Carta sorteada"],
  },
  three_cards: {
    id: "three_cards",
    name: "Tres Cartas",
    shortName: "Tres Cartas",
    cardCount: 3,
    credits: 1,
    description: "Para observar passado, presente e tendencia.",
    positions: ["Passado", "Presente", "Tendencia"],
  },
  path_block: {
    id: "path_block",
    name: "Caminho e Bloqueio",
    shortName: "Caminho e Bloqueio",
    cardCount: 3,
    credits: 1,
    description: "Para entender uma situacao, um bloqueio e um caminho possivel.",
    positions: ["Cenario atual", "Bloqueio", "Caminho possivel"],
  },
};

export const spreadList = Object.values(spreadTypes);

export function getSpread(id) {
  return spreadTypes[id] || spreadTypes.single;
}

export function getSpreadName(id) {
  return getSpread(id).name;
}
