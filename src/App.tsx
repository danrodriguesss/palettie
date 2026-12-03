import { useState } from "react";

import Header from "./components/Header";
import PromptInput from "./components/PromptInput";
import PaletteViewer from "./components/PaletteViewer";

import type { Color } from "./types/palette";

import { hslToHex } from "./utils/generatePalette";

const initalPalette: Color[] = [
  { name: "Terracota", hex: "#C16A4A" },
  { name: "Areia", hex: "#E8D5B7" },
  { name: "Oliva", hex: "#777B52" },
  { name: "Creme", hex: "#F5EBDD" },
  { name: "Café", hex: "#49352A" },
];

function App() {
  const [prompt, setPrompt] = useState("");
  const [palette, setPalette] = useState<Color[]>(initalPalette);

  const handleGenerate = () => {
    console.log("Prompt enviado:", prompt);
    console.log("Teste de hslToHex:", hslToHex(0, 100, 50));
    console.log("Teste de hslToHex:", hslToHex(120, 100, 50));
    console.log("Teste de hslToHex:", hslToHex(240, 100, 50));
  };

  return (
    <>
      <Header />
      <PromptInput
        prompt={prompt}
        onPromptChange={setPrompt}
        onGenerate={handleGenerate}
      />
      <PaletteViewer colors={palette} />

      <p>{prompt}</p>
    </>
  );
}

export default App;
