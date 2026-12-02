import styled from "styled-components";

export const Container = styled.header`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 20px 50px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  /* Celulares */
  @media (max-width: 600px) {
    padding: 18px 16px;
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.8px;
  color: ${({ theme }) => theme.colors.primary};
  transition: color 0.2s ease-in-out;

  white-space: nowrap;

  svg {
    flex-shrink: 0;
    color: inherit;
    transition: color 0.2s ease-in-out;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

export const Subtitle = styled.span`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 13px;
  font-weight: 500;

  /* Celulares */
  @media (max-width: 600px) {
    display: none;
  }
`;
