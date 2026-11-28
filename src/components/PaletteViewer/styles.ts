import styled from "styled-components";

export const Container = styled.section`
  width: 100%;
  max-width: 1000px;
  margin: 60px auto 0px;
  padding: 0px 30px;
`;

export const PaletteGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
`;

export const ColorCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ColorPreview = styled.div<{ $color: string }>`
  width: 100%;
  height: 300px;

  background-color: ${({ $color }) => $color};
  border-radius: ${({ theme }) => theme.radius.medium};
  border: 1px solid ${({ theme }) => theme.colors.border};

  cursor: pointer;

  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-5px);
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const ColorInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const ColorName = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 14px;
  font-weight: 600;
`;

export const ColorHex = styled.span`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 13px;
`;

export const CopyFeedback = styled.span`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 11px;
`;
