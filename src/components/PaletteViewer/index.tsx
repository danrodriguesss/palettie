import { useState } from "react";
import type { Color } from "../../App";
import {
  Container,
  PaletteGrid,
  ColorCard,
  ColorPreview,
  ColorInfo,
  ColorName,
  ColorHex,
  CopyFeedback,
} from "./styles";

interface PaletteViewerProps {
  colors: Color[];
}

const PaletteViewer = ({ colors }: PaletteViewerProps) => {
  const [copiedColor, setCopiedColor] = useState("");

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedColor(hex);
    } catch (error) {
      console.error("Não foi possível copiar a cor:", error);
    }
  };

  return (
    <Container>
      <PaletteGrid>
        {colors.map((color) => (
          <ColorCard key={color.hex}>
            <ColorPreview
              $color={color.hex}
              onClick={() => handleCopy(color.hex)}
              title={`Copiar ${color.hex}`}
            />

            <ColorInfo>
              <ColorName>{color.name}</ColorName>
              <ColorHex>{color.hex}</ColorHex>
              <CopyFeedback>
                {copiedColor === color.hex ? "Copiado!" : "Clique para copiar"}
              </CopyFeedback>
            </ColorInfo>
          </ColorCard>
        ))}
      </PaletteGrid>
    </Container>
  );
};

export default PaletteViewer;
