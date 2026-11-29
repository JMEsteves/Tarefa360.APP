import { Link } from "react-router-dom";
import { SidebarAdministrador } from "../../componentes/SidebarAdministrador/SidebarAdministrador";
import { TopbarAdministrador } from "../../componentes/TopbarAdministrador/TopbarAdministrador";
import style from "./usuariosADM.module.css";
import { Table, Modal, Button } from "react-bootstrap";
import { MdEdit, MdDelete } from "react-icons/md";
import { useEffect, useState } from "react";
import UsuarioAPI from "../../services/usuarioAPI";

export function UsuariosAdm() {
  const [usuariosAdm, setUsuariosAdm] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);

  // Carrega os usuários cadastrados.
  async function carregarUsuarios() {
    try {
      const listaUsuarios = await UsuarioAPI.listarAsync();
      setUsuariosAdm(listaUsuarios);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
      setUsuariosAdm([]);
    }
  }

  // Abre o modal e seleciona o usuário.
  function handleClickDeletar(usuario) {
    setUsuarioSelecionado(usuario);
    setMostrarModal(true);
  }

  // Realiza a exclusão do usuário.
  async function handleDeletar() {
    if (!usuarioSelecionado) {
      return;
    }

    try {
      await UsuarioAPI.deletarAsync(usuarioSelecionado.id);

      // Atualiza a lista sem recarregar a página.
      setUsuariosAdm((listaAtual) =>
        listaAtual.filter((usuario) => usuario.id !== usuarioSelecionado.id),
      );

      setMostrarModal(false);
      setUsuarioSelecionado(null);
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);
      alert("Não foi possível excluir o usuário.");
    }
  }

  // Fecha o modal.
  function handleFecharModal() {
    setMostrarModal(false);
    setUsuarioSelecionado(null);
  }

  // Carrega os usuários ao abrir a página.
  useEffect(() => {
    carregarUsuarios();
  }, []);

  return (
    <>
      <SidebarAdministrador>
        <TopbarAdministrador>
          <div className={style.pagina_conteudo}>
            <div className={style.pagina_cabecalho}>
              <h3>Usuários</h3>

              <Link to="adm/usuario/novo" className={style.botao_novo}>
                + Novo
              </Link>
            </div>

            <div className={style.tabela}>
              <Table responsive>
                <thead className={style.tabela_cabecalho}>
                  <tr>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody className={style.tabela_corpo}>
                  {usuariosAdm.length > 0 ? (
                    usuariosAdm.map((usuario) => (
                      <tr key={usuario.id}>
                        <td>{usuario.nome}</td>

                        <td>{usuario.email}</td>

                        <td>
                          {/* Botão de edição. */}
                          <Link
                            to="/usuario/editar"
                            state={usuario}
                            className={style.botao_editar}
                          >
                            <MdEdit />
                          </Link>

                          {/* Botão de exclusão. */}
                          <button
                            type="button"
                            onClick={() => handleClickDeletar(usuario)}
                            className={style.botao_deletar}
                          >
                            <MdDelete />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3">Nenhum usuário cadastrado.</td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </div>
        </TopbarAdministrador>
      </SidebarAdministrador>

      {/* Modal de confirmação de exclusão. */}
      <Modal show={mostrarModal} onHide={handleFecharModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar exclusão</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Tem certeza que deseja excluir o usuário{" "}
          <strong>{usuarioSelecionado?.nome}</strong>?
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleFecharModal}>
            Cancelar
          </Button>

          <Button variant="danger" onClick={handleDeletar}>
            Excluir
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
