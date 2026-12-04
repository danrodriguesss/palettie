export const getColorName = (
  hue: number,
  saturation: number,
  lightness: number,
  usedNames: Set<string> = new Set(),
): string => {
  let candidates: string[];

  // Cores neutras
  if (saturation < 20) {
    candidates =
      lightness >= 90
        ? ["Neve", "Branco-gelo", "Pérola"]
        : lightness >= 78
          ? ["Marfim", "Creme", "Baunilha"]
          : lightness >= 60
            ? ["Névoa", "Prata", "Cinza-pérola"]
            : lightness <= 18
              ? ["Carvão", "Ônix", "Ébano"]
              : ["Grafite", "Chumbo", "Ardósia"];
  }

  // Vermelhos
  else if (hue < 15 || hue >= 355) {
    candidates =
      lightness < 40
        ? ["Vinho", "Bordô", "Cereja"]
        : lightness >= 70
          ? ["Rosa chá", "Pêssego rosado", "Blush"]
          : ["Cereja", "Rubi", "Romã"];
  }

  // Laranjas
  else if (hue < 35) {
    candidates =
      lightness < 45
        ? ["Cobre", "Canela", "Ferrugem"]
        : lightness >= 70
          ? ["Damasco", "Pêssego", "Melão"]
          : saturation >= 65
            ? ["Terracota", "Tijolo", "Abóbora"]
            : ["Caramelo", "Âmbar", "Conhaque"];
  }

  // Amarelos
  else if (hue < 75) {
    candidates =
      lightness < 50
        ? ["Mostarda", "Açafrão", "Ouro velho"]
        : lightness >= 70
          ? ["Baunilha", "Manteiga", "Champanhe"]
          : ["Âmbar", "Mel", "Dourado"];
  }

  // Verdes
  else if (hue < 165) {
    candidates =
      saturation < 40
        ? ["Sálvia", "Eucalipto", "Alecrim"]
        : lightness < 40
          ? ["Musgo", "Floresta", "Esmeralda"]
          : lightness >= 70
            ? ["Menta", "Pistache", "Hortelã"]
            : ["Oliva", "Lima", "Folha"];
  }

  // Turquesas
  else if (hue < 200) {
    candidates =
      lightness < 40
        ? ["Petróleo", "Abismo", "Atlântico"]
        : lightness >= 70
          ? ["Água-marinha", "Piscina", "Gelo"]
          : ["Turquesa", "Jade", "Aqua"];
  }

  // Azuis
  else if (hue < 255) {
    candidates =
      saturation < 40
        ? ["Ardósia", "Aço", "Nuvem"]
        : lightness < 40
          ? ["Oceano", "Marinho", "Safira"]
          : lightness >= 70
            ? ["Céu", "Gelo azul", "Celeste"]
            : ["Safira", "Cobalto", "Denim"];
  }

  // Violetas
  else if (hue < 295) {
    candidates =
      lightness < 40
        ? ["Ameixa", "Berinjela", "Uva"]
        : lightness >= 70
          ? ["Lavanda", "Lilás", "Íris"]
          : ["Orquídea", "Violeta", "Ametista"];
  }

  // Magentas
  else if (hue < 315) {
    candidates =
      lightness < 40
        ? ["Amora", "Fruta-do-conde", "Borgonha"]
        : lightness >= 70
          ? ["Malva", "Rosa pastel", "Flamingo"]
          : ["Framboesa", "Magenta", "Fúcsia"];
  }

  // Rosas
  else if (hue < 335) {
    candidates =
      lightness < 40
        ? ["Amora", "Vinho rosado", "Framboesa"]
        : lightness >= 70
          ? ["Algodão-doce", "Ballet", "Bala de goma"]
          : ["Rosa antigo", "Malva", "Pitaya"];
  }

  // Rosas avermelhados
  else {
    candidates =
      lightness < 40
        ? ["Cereja escura", "Framboesa", "Vinho"]
        : lightness >= 70
          ? ["Rosa chá", "Goiaba", "Coral suave"]
          : ["Goiaba", "Melancia", "Coral"];
  }

  return candidates.find((name) => !usedNames.has(name)) ?? candidates[0];
};
