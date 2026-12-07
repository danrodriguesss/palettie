import { useState } from "react";

import { generatePalette as requestPalette } from "./services/paletteService";

import Header from "./components/Header";
import PromptInput from "./components/PromptInput";
import PaletteViewer from "./components/PaletteViewer";

import type { Color } from "./types/palette";

// import { generatePalette } from "./utils/generatePalette";

const initialPalette: Color[] = [
  { name: "Terracota", hex: "#C16A4A" },
  { name: "Areia", hex: "#E8D5B7" },
  { name: "Oliva", hex: "#777B52" },
  { name: "Creme", hex: "#F5EBDD" },
  { name: "Café", hex: "#49352A" },
];

function App() {
  const [prompt, setPrompt] = useState("");
  const [palette, setPalette] = useState<Color[]>(initialPalette);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Descreva a paleta que deseja gerar.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const result = await requestPalette(prompt);

      setPalette(result.colors);
    } catch (error) {
      console.error("Erro ao gerar paleta:", error);

      setError("Não foi possível gerar sua paleta. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />
      <PromptInput
        prompt={prompt}
        onPromptChange={setPrompt}
        onGenerate={handleGenerate}
        isLoading={isLoading}
      />

      {error && <p>{error}</p>}

      <PaletteViewer colors={palette} />
    </>
  );
}

export default App;
