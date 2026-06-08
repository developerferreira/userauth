import styled from "styled-components";

export const Container = styled.div`
  padding: 20px;
`;

export const Title = styled.h1`
  font-size: 24px;
  color: white;
`;

export const TxtDestaque = styled.span`
  font-weight: bold;
  color: #3BA6FF;
`;

export const Btn = styled.button`
  font-size: 16px;
  background-color: transparent;
  border-radius: 6px;
  border-color: white;
  padding: 10px 15px;
  margin-right: 10px;
  color: white;
  cursor: pointer;
  transition: background-color 0.4s, border-color 0.4s;

  &:hover {
    background-color: #3BA6FF;
    border-color: #3BA6FF;
  }

  &:active {
    background-color: #1E90FF;
    border-color: #1E90FF;
  }
`;

export const logoutBtn = styled.button`
  font-size: 16px;
  background-color: transparent;
  border-radius: 6px;
  border-color: white;
  padding: 10px 15px;
  margin-right: 10px;
  color: white;
  cursor: pointer;
  transition: background-color 0.4s, border-color 0.4s;

  &:hover {
    background-color: #FF3B3B;
    border-color: #FF3B3B;
  }

  &:active {
    background-color: #FF1E1E;
    border-color: #FF1E1E;
  }
`;

export const deleteBtn = styled.button`
  font-size: 16px;
  background-color: transparent;
  border-radius: 6px;
  border-color: white;
  padding: 10px 15px;
  color: white;
  cursor: pointer;
  transition: background-color 0.4s, border-color 0.4s;

  &:hover {
    background-color: black;
    border-color: transparent;
  }

  &:active {
    background-color: #333;
    border-color: transparent;
  }
`;

export const InfoBox = styled.div`
  margin-top: 5px;
  padding: 10px;
  background-color: #222;
  border-radius: 6px;
`;

export const InfoItem = styled.p`
  color: white;
  margin: 5px 0;
`;

export const Footer = styled.footer`
  margin-top: auto;
`;

export const GithubIcon = styled.i`
  font-size: 3rem;
  color: white;
  cursor: pointer;
`;

export const Txt = styled.p`
  width: fit-content;
  color: white;
  margin-top: 20px;
  cursor: pointer;

  &:hover {
    ${TxtDestaque} {
      &:hover {
        text-decoration: underline;
      }
    }
  }
`;