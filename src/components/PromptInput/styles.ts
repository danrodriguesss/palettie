import styled from "styled-components";

export const Container = styled.section`
  width: 100%;
  max-width: 700px;
  margin: 80px auto 0;

  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Title = styled.h1`
  font-size: 32px;
  font-weight: 600;
  letter-spacing: -1.2px;
  text-align: center;

  color: ${({ theme }) => theme.colors.primary};
`;

export const Description = styled.p`
  font-size: 15px;
  line-height: 1.6;
  text-align: center;

  color: ${({ theme }) => theme.colors.secondary};
`;

export const InputContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 12px;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.medium};

  transition: border-color 0.2s ease;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.secondary};
  }
`;

export const TextArea = styled.textarea`
  flex: 1;
  min-height: 50px;
  resize: none;

  border: none;
  outline: none;
  background: transparent;

  color: ${({ theme }) => theme.colors.primary};
  font-size: 16px;

  &::placeholder {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

export const GenerateButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 14px 18px;
  border: none;
  border-radius: ${({ theme }) => theme.radius.small};

  background-color: ${({ theme }) => theme.colors.accent};
  color: white;

  font-size: 13px;
  font-weight: 600;

  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
  }
`;
