import { Palette } from "lucide-react";
import { Container, Brand, Subtitle } from "./styles";

const Header = () => {
  return (
    <Container>
      <Brand>
        <Palette size={22} strokeWidth={1.8} />
        Palettie
      </Brand>

      <Subtitle>AI Palette Color Generator</Subtitle>
    </Container>
  );
};

export default Header;
