import styled from 'styled-components'
import filme from '../../imagens/filme.png'
const lancamentos = [
{ nome: 'Off Campus', id: 1, src: filme },
{ nome: 'Como eu era antes de você', id: 2, src: filme },
{ nome: 'Como perder um homem em 10 dias', id: 3, src: filme },
{ nome: '10 coisas que eu odeio em você', id: 4, src: filme }
]
const LancamentosContainer = styled.section`
background-color: #188f7b;
padding: 50px 0;
text-align: center;
`
const Titulo = styled.h2`
color: #dcdc21;
font-size: 32px;
`
const Filmes = styled.div`
display: flex;
justify-content: center;
gap: 30px;
flex-wrap: wrap;
`
const FilmeCard = styled.div`
background-color: #c00e96;
width: 180px;
padding: 20px;

border-radius: 10px;
`
const Capa = styled.img`
width: 100px;
`
function UltimosLancamentos() {
return (
<LancamentosContainer>
<Titulo>Últimos Lançamentos</Titulo>
<Filmes>
{lancamentos.map(filme => (
<FilmeCard>
<Capa src={filme.src} alt={filme.nome} />
<p>{filme.nome}</p>
</FilmeCard>
))}
</Filmes>
</LancamentosContainer>
)
}
export default UltimosLancamentos