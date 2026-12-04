import styled from "styled-components";

export const Container = styled.section`
  width: 100%;
  max-width: 1000px;
  margin: 60px auto 0px;
  padding: 0px 30px;

  /* Celulares */
  @media (max-width: 600px) {
    margin-top: 40px;
    padding: 0 16px;
  }
`;

export const PaletteGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;

  /* Tablets e telas menores */
  @media (max-width: 900px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  /* Celulares */
  @media (max-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const ColorCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const CopyIcon = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 34px;
  height: 34px;

  border-radius: ${({ theme }) => theme.radius.small};

  background-color: rgba(255, 255, 255, 0.85);
  color: #242424;

  opacity: 0;
  transition: opacity 0.2s ease;
`;

export const ColorPreview = styled.button<{ $color: string }>`
  position: relative;

  width: 100%;
  height: 300px;

  background-color: ${({ $color }) => $color};
  border-radius: ${({ theme }) => theme.radius.medium};
  border: 1px solid ${({ theme }) => theme.colors.border};

  cursor: pointer;

  transition:
    background-color 0.4s ease,
    transform 0.2s ease;

  &:hover {
    transform: translateY(-5px);
  }

  &:hover ${CopyIcon} {
    opacity: 1;
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  &:focus-visible ${CopyIcon} {
    opacity: 1;
  }

  /* Tablets e telas menores */
  @media (max-width: 900px) {
    height: 240px;
  }

  /* Celulares */
  @media (max-width: 600px) {
    height: 180px;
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
