import { Sparkles } from "lucide-react";

import {
  Container,
  Title,
  Description,
  InputContainer,
  TextArea,
  GenerateButton,
} from "./styles";

interface PromptInputProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

function PromptInput({
  prompt,
  onPromptChange,
  onGenerate,
  isLoading,
}: PromptInputProps) {
  return (
    <Container>
      <Title>Encontre a harmonia das cores.</Title>

      <Description>
        Descreva a atmosfera, o estilo ou a sensação que deseja transmitir. A
        inteligência artificial cria uma paleta para você.
      </Description>

      <InputContainer>
        <TextArea
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder="Ex.: Uma cafeteria aconchegante, com tons terrosos e verdes..."
        />

        <GenerateButton
          onClick={onGenerate}
          disabled={isLoading}
          aria-busy={isLoading}
        >
          <Sparkles size={16} />
          {isLoading ? "Gerando..." : "Gerar paleta"}
        </GenerateButton>
      </InputContainer>
    </Container>
  );
}

export default PromptInput;
