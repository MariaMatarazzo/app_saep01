// produtos/cadastro/page.tsx
'use client';
import FormularioProduto from "../../components/FormularioProduto";
import NavBar from "../../components/Navbar";
import { withAuth } from "../../components/withAuth";

function PaginaCadastro() {
    return (
        <section>
            <NavBar text="Cadastro de Produto" />
            <FormularioProduto />
        </section>
    );
}

export default withAuth(PaginaCadastro);