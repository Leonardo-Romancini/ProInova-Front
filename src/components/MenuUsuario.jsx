import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function MenuUsuario() {
    const [open, setOpen] = useState(false);

    function logout() {
        localStorage.removeItem("token");
        window.location.href = "/home";
    }

    // const response = axios.get("http://localhost:8080/")

    return (
        <>
            {/* Ícone no header */}
            <span
                className="material-symbols-outlined user-icon"
                onClick={() => setOpen(true)}
            >
                account_circle
            </span>

            {/* Overlay para clicar fora e fechar */}
            {open && <div className="overlay" onClick={() => setOpen(false)}></div>}

            {/* MENU LATERAL */}
            <div className={`sidebar ${open ? "open" : ""}`}>

                {/* TOPO */}
                <div className="sidebar-content">
                    <div className="sidebar-header">
                        <div>
                            <p className="user-name">teste</p>
                            <p className="user-email">teste</p>
                        </div>
                    </div>


                    <p className="section-title">PROJETOS</p>
                    <div className="menu-item">
                        <span className="material-symbols-outlined">add</span>
                        <Link to="/projeto-criar">Criar projeto</Link>
                    </div>
                    <div className="menu-item">
                        <span className="material-symbols-outlined">
                            view_list
                        </span>
                        <a href="/meus-projetos">Meus projetos</a>
                    </div>
                    <div className="menu-item">
                        <span className="material-symbols-outlined">
                            checklist_rtl
                        </span>
                        <a href="/estagio">Estágios de Dev</a>
                    </div>
                    <div className="menu-item">
                        <span className="material-symbols-outlined">
                        assignment_globe
                        </span>
                        <a href="/area">Áreas de Atuação</a>
                    </div>
                    <p className="section-title">MINHA CONTA</p>

                    <div className="menu-item">
                        <span className="material-symbols-outlined">
                            settings
                        </span>
                        <a href="/configuracoes">Configurações</a>
                    </div>

                </div>

                {/* RODAPÉ */}
                <div className="sidebar-footer" onClick={logout}>
                    <p className="logout-text">Sair</p>
                    <span className="material-symbols-outlined">logout</span>

                </div>

            </div>
        </>
    );
}

export default MenuUsuario;