import { useEffect, useState, UseState } from "react";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);

  // Função que faz consumo da api, por isso é async
  const getUsers = async () => {
    try {
      // Await significa "aguarde" por ser um função assíncrona
      const response = await fetch("http://localhost:3000/users");
      // O método json retira os meta dados e informações das portas e captura apenas os dados,
      // nesse caso os dados de "users"
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Erro: Na busca de usuários", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <h2>Lista de Usuários</h2>
      {/**Pergunta se o tamanho da lista de usuário é igual a zero. */}
      {users.length === 0 ? (
        <p>Não há Usuários.</p>
      ) : (
        users.map((u) => (
          <div key={u.id}>
            <strong>{u.name}</strong> {u.email}
          </div>
        ))
      )}
    </div>
  );
}

// comando servidor: // npm create vite@latest fetch-get
