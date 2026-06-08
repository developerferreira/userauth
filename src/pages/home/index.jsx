import * as styled from "./style";
import { GlobalStyle } from "../../../public/styles/globalStyle.js";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    fetch('http://localhost:3000/me', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    }).then(res => {
      if (!res.ok) {
        throw new Error('Token inválido ou expirado.');
      }

      return res.json();
    }).then(userData => {
      setUser(userData);
    }).catch((err) => {
      console.error('Erro ao validar token:', err);
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      navigate('/login');
    });
  }, [navigate]);

  if (!user) return null;

  function toggleUserInfo() {
    setShowInfo(prev => !prev);
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

  function deleteAcc() {
    const confirmDelete = window.confirm('Você tem certeza que deseja excluir sua conta? Esta ação é permanente.');
    if (!confirmDelete) return;

    fetch(`http://localhost:3000/delete-account`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(response => response.json())
      .then(data => {
        alert(data.message);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/register');
      })
      .catch(error => {
        console.error('Erro ao excluir a conta:', error);
      });
  }

  function goToGithub() {
    window.open('https://github.com/developerferreira', '_blank');
  }

  return (
    <>
      <GlobalStyle />
      <styled.Container>
        <styled.Title>
          Olá <styled.TxtDestaque>{user.displayName}</styled.TxtDestaque>! 
          Obrigado por dar uma olhada em meu projeto 😉.
        </styled.Title>

        <styled.Btn onClick={toggleUserInfo}>Informações de login</styled.Btn>
        <styled.logoutBtn onClick={logout}>Sair</styled.logoutBtn>
        <styled.deleteBtn onClick={deleteAcc}>Excluir conta</styled.deleteBtn>

        <styled.InfoBox hidden={!showInfo}>
          <styled.InfoItem>
            <strong>Nome de usuário:</strong>{" "}
            <styled.TxtDestaque>{user.username}</styled.TxtDestaque>
          </styled.InfoItem>

          <styled.InfoItem>
            <strong>Nome de exibição:</strong>{" "}
            <styled.TxtDestaque>{user.displayName}</styled.TxtDestaque>
          </styled.InfoItem>

          <styled.InfoItem>
            <strong>Email:</strong>{" "}
            <styled.TxtDestaque>{user.email}</styled.TxtDestaque>
          </styled.InfoItem>

          <styled.InfoItem>
            <strong>ID:</strong>{" "}
            <styled.TxtDestaque>{user._id} (Usado para exclusão de usuário)</styled.TxtDestaque>
          </styled.InfoItem>
        </styled.InfoBox>

        <styled.Footer>
          <styled.Txt onClick={goToGithub}>Feito por <styled.TxtDestaque>Felipe Ferreira</styled.TxtDestaque></styled.Txt>
          
          <styled.GithubIcon>
            <i className="bi bi-github" onClick={goToGithub}></i>
          </styled.GithubIcon>
        </styled.Footer>

      </styled.Container>
    </>
  );
}

export default Home;