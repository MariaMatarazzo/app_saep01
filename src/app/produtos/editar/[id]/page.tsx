// produtos/editar/[id]/page.tsx
'use client';
import NavBar from '../../../components/navbar';
import FormularioProduto from '../../../components/FormularioProduto';
import { withAuth } from '../../../components/withAuth';

function PaginaEdicao({ params }: { params: { id: string } }) {
    return (
        <section className="h-screen">
            <NavBar text="Edição de Produto" />
            <FormularioProduto id={params.id} />
        </section>
    );
}

export default withAuth(PaginaEdicao);