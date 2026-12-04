import { useEffect, useState } from "react";
import type { Color } from "../../types/palette";
import { Copy, Check } from "lucide-react";
import {
  Container,
  PaletteGrid,
  ColorCard,
  ColorPreview,
  ColorInfo,
  ColorName,
  ColorHex,
  CopyFeedback,
  CopyIcon,
} from "./styles";

interface PaletteViewerProps {
  colors: Color[];
}

const PaletteViewer = ({ colors }: PaletteViewerProps) => {
  const [copiedColor, setCopiedColor] = useState("");

  useEffect(() => {
    if (!copiedColor) return;

    const timeout = setTimeout(() => {
      setCopiedColor("");
    }, 2000);

    return () => clearTimeout(timeout);
  }, [copiedColor]);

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
        {colors.map((color, index) => (
          <ColorCard key={index}>
            <ColorPreview
              $color={color.hex}
              onClick={() => handleCopy(color.hex)}
              title={`Copiar ${color.hex}`}
              aria-label={
                copiedColor === color.hex
                  ? `Cor ${color.name} copiada!`
                  : `Copiar a cor ${color.name}, código ${color.hex}`
              }
            >
              <CopyIcon>
                {copiedColor === color.hex ? (
                  <Check size={16} />
                ) : (
                  <Copy size={16} />
                )}
              </CopyIcon>
            </ColorPreview>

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
