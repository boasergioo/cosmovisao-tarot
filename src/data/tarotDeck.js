const majorMeanings = {
  "O Louco": ["novos comecos", "espontaneidade", "abertura"],
  "O Mago": ["intencao", "recursos internos", "manifestacao"],
  "A Sacerdotisa": ["intuicao", "silencio", "sabedoria interna"],
  "A Imperatriz": ["cuidado", "fertilidade criativa", "acolhimento"],
  "O Imperador": ["estrutura", "limites", "responsabilidade"],
  "O Hierofante": ["tradicao", "aprendizado", "sentido"],
  "Os Enamorados": ["escolha", "vinculos", "valores"],
  "O Carro": ["direcao", "coragem", "movimento"],
  "A Forca": ["mansidao", "presenca", "autodomino"],
  "O Eremita": ["recolhimento", "busca", "clareza interior"],
  "A Roda da Fortuna": ["ciclos", "mudanca", "tempo"],
  "A Justica": ["equilibrio", "consequencia", "discernimento"],
  "O Enforcado": ["pausa", "nova perspectiva", "entrega"],
  "A Morte": ["transicao", "desapego", "renovacao"],
  "A Temperanca": ["integracao", "moderação", "cura"],
  "O Diabo": ["apego", "sombra", "padroes"],
  "A Torre": ["ruptura", "verdade", "libertacao"],
  "A Estrela": ["esperanca", "reconexao", "confiança"],
  "A Lua": ["incerteza", "sensibilidade", "imaginacao"],
  "O Sol": ["vitalidade", "clareza", "alegria"],
  "O Julgamento": ["chamado", "revisao", "renascimento"],
  "O Mundo": ["conclusao", "inteireza", "pertencimento"],
};

const suits = {
  Paus: {
    element: "fogo",
    theme: "energia, desejo e acao criativa",
    cards: [
      ["As de Paus", "centelha inicial", "Um impulso novo pede espaco para nascer."],
      ["Dois de Paus", "visao", "Ha um convite para planejar antes de agir."],
      ["Tres de Paus", "expansao", "O horizonte se amplia quando voce sustenta a iniciativa."],
      ["Quatro de Paus", "celebracao", "A base afetiva e criativa merece reconhecimento."],
      ["Cinco de Paus", "atrito", "Diferencas podem revelar forca, nao apenas conflito."],
      ["Seis de Paus", "reconhecimento", "Algo em voce busca ser visto com integridade."],
      ["Sete de Paus", "posicionamento", "Defender limites pode ser parte do amadurecimento."],
      ["Oito de Paus", "movimento rapido", "Os sinais pedem agilidade e escuta do timing."],
      ["Nove de Paus", "resiliencia", "Mesmo cansado, ha sabedoria no que voce protege."],
      ["Dez de Paus", "sobrecarga", "Nem tudo precisa continuar nos seus ombros."],
      ["Pajem de Paus", "curiosidade", "Uma parte sua quer experimentar sem cinismo."],
      ["Cavaleiro de Paus", "impulso", "A intensidade precisa encontrar direcao consciente."],
      ["Rainha de Paus", "magnetismo", "Sua presenca criativa pode liderar sem forcar."],
      ["Rei de Paus", "lideranca", "A visao ganha corpo quando encontra responsabilidade."],
    ],
  },
  Copas: {
    element: "agua",
    theme: "emocoes, vinculos e escuta sensivel",
    cards: [
      ["As de Copas", "abertura afetiva", "Uma fonte emocional se apresenta com delicadeza."],
      ["Dois de Copas", "encontro", "A troca pede reciprocidade e honestidade emocional."],
      ["Tres de Copas", "comunidade", "A alegria compartilhada tambem sustenta processos."],
      ["Quatro de Copas", "apatia", "Talvez seja tempo de notar o que voce deixou de receber."],
      ["Cinco de Copas", "luto", "O que doeu merece cuidado, mas nao precisa ocupar tudo."],
      ["Seis de Copas", "memoria", "O passado aparece como lembranca, nao como prisao."],
      ["Sete de Copas", "imaginacao", "Muitas possibilidades pedem discernimento amoroso."],
      ["Oito de Copas", "afastamento", "Sair de algo pode ser uma forma de voltar a si."],
      ["Nove de Copas", "contentamento", "Ha valor em reconhecer desejos simples e verdadeiros."],
      ["Dez de Copas", "pertencimento", "A plenitude afetiva nasce de presenca, nao de perfeicao."],
      ["Pajem de Copas", "sensibilidade", "Uma mensagem sutil pede espaco para ser sentida."],
      ["Cavaleiro de Copas", "romantizacao", "O ideal precisa conversar com o real."],
      ["Rainha de Copas", "acolhimento", "Cuidar nao deve significar esquecer de si."],
      ["Rei de Copas", "maturidade emocional", "Sentir com profundidade pode conviver com equilibrio."],
    ],
  },
  Espadas: {
    element: "ar",
    theme: "pensamento, palavra e clareza mental",
    cards: [
      ["As de Espadas", "clareza", "Uma verdade simples pode cortar confusoes antigas."],
      ["Dois de Espadas", "impasse", "Evitar olhar tambem consome energia."],
      ["Tres de Espadas", "dor mental", "Nomear a ferida pode abrir caminho para cuidado."],
      ["Quatro de Espadas", "repouso", "A mente precisa de pausa para reorganizar sentido."],
      ["Cinco de Espadas", "tensao", "Vencer a qualquer custo talvez cobre caro."],
      ["Seis de Espadas", "transicao", "A travessia pode ser discreta, mas significativa."],
      ["Sete de Espadas", "estrategia", "Observe onde a autoprotecao vira isolamento."],
      ["Oito de Espadas", "limitacao", "Algumas grades sao feitas de narrativas repetidas."],
      ["Nove de Espadas", "ansiedade", "O pensamento pede aterramento e ternura."],
      ["Dez de Espadas", "fim de ciclo mental", "Algo precisa terminar para a mente descansar."],
      ["Pajem de Espadas", "observacao", "Curiosidade e cautela podem caminhar juntas."],
      ["Cavaleiro de Espadas", "pressa mental", "Rapidez sem escuta pode virar ruído."],
      ["Rainha de Espadas", "lucidez", "Clareza tambem pode ser compassiva."],
      ["Rei de Espadas", "criterio", "A decisao madura nasce de verdade e responsabilidade."],
    ],
  },
  Ouros: {
    element: "terra",
    theme: "corpo, recursos e construcao concreta",
    cards: [
      ["As de Ouros", "semente concreta", "Uma oportunidade pequena pode pedir cultivo constante."],
      ["Dois de Ouros", "ajuste", "Equilibrar demandas exige ritmo, nao rigidez."],
      ["Tres de Ouros", "colaboracao", "A construcao melhora quando saberes se encontram."],
      ["Quatro de Ouros", "controle", "Seguranca demais pode virar fechamento."],
      ["Cinco de Ouros", "escassez", "Sentir falta nao significa estar sem amparo possivel."],
      ["Seis de Ouros", "troca", "Dar e receber pedem medida justa."],
      ["Sete de Ouros", "paciencia", "Nem todo resultado aparece no tempo da ansiedade."],
      ["Oito de Ouros", "aperfeicoamento", "A pratica cotidiana tambem e caminho espiritual."],
      ["Nove de Ouros", "autonomia", "Ha beleza em reconhecer o que voce sustentou."],
      ["Dez de Ouros", "legado", "O cuidado com o futuro se faz em escolhas presentes."],
      ["Pajem de Ouros", "aprendizado concreto", "Uma nova habilidade pede humildade e constancia."],
      ["Cavaleiro de Ouros", "persistencia", "O passo lento tambem chega quando e fiel ao caminho."],
      ["Rainha de Ouros", "nutricao material", "Cuidar do corpo e do cotidiano tambem orienta a alma."],
      ["Rei de Ouros", "estabilidade", "A seguranca amadurecida compartilha sem ostentar."],
    ],
  },
};

export const tarotDeck = [
  ...Object.entries(majorMeanings).map(([name, [meaning, symbol, energy]]) => ({
    id: name.toLowerCase().replaceAll(" ", "-"),
    arcana: "Arcano Maior",
    suit: null,
    name,
    meaning,
    symbolicInterpretation: `Esta carta fala de ${symbol}, convidando a olhar a experiencia com mais presenca e responsabilidade simbolica.`,
    energy,
  })),
  ...Object.entries(suits).flatMap(([suit, suitData]) =>
    suitData.cards.map(([name, meaning, interpretation]) => ({
      id: `${suit}-${name}`.toLowerCase().replaceAll(" ", "-"),
      arcana: "Arcano Menor",
      suit,
      name,
      meaning,
      symbolicInterpretation: `${interpretation} No campo de ${suitData.theme}, ela pede atencao ao que esta sendo cultivado.`,
      energy: suitData.element,
    })),
  ),
];

export function drawCards(count) {
  const pool = [...tarotDeck];
  const cards = [];

  while (cards.length < count && pool.length > 0) {
    const index = Math.floor(Math.random() * pool.length);
    cards.push(pool.splice(index, 1)[0]);
  }

  return cards;
}
