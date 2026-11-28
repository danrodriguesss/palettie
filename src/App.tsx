import { useState } from "react";

import Header from "./components/Header";
import PromptInput from "./components/PromptInput";

function App() {
  const [prompt, setPrompt] = useState("");

  const handleGenerate = () => {
    console.log("Prompt enviado:", prompt);
  };

  return (
    <>
      <Header />
      <PromptInput
        prompt={prompt}
        onPromptChange={setPrompt}
        onGenerate={handleGenerate}
      />

      <p>{prompt}</p>
    </>
  );
}

export default App;
