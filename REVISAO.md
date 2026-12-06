# Revisão do conteúdo com o MPM

> Site publicado em https://v-rogana.github.io/mpm/ (branch `main`).

Este site está em **modo revisão** (`modoRevisao: true` em `src/config.ts`). Nesse modo:

- uma faixa amarela no topo avisa que é uma versão para revisão;
- a lista do que falta confirmar aparece no fim da página;
- os buscadores são orientados a não indexar o site (`noindex`).

As caixas “A confirmar” no meio do texto estão desligadas (`pendenciasNoTexto: false`), para a página ficar limpa. Quando o MPM aprovar tudo, mude `modoRevisao` para `false`.

## Como as informações são tratadas

| Origem | Como aparece no site |
| --- | --- |
| O que o MPM publicou (Instagram @mpm_bh, materiais do link da bio) ou confirmou diretamente (revisões, ata) | Texto normal, na voz do MPM |
| Outras instituições (Polícia Civil, Câmara Municipal) | Sem selo. O texto nomeia a instituição: “segundo dados da Polícia Civil”, “como o MPM apontou na Câmara Municipal” |
| O que ainda não foi confirmado | Fica fora da página e entra na lista abaixo |

A lista central de fontes fica em `src/data/fontes.ts`; a de pendências, em `src/data/pendencias.ts`.

## Pontos a confirmar

1. **Banco de currículos:** qual a situação atual da iniciativa? O texto segue a publicação dos eixos no Instagram.
2. **Logo em alta resolução** (SVG ou PNG grande). O site usa uma versão pequena tirada do modelo anterior.
3. **Nome oficial:** a ata registrada traz o nome **Movimento Emancipacionista Popular da Mulher** (nome fantasia MPM). O site deve mencionar esse nome, por exemplo no rodapé?

## Ajustes finais do MPM: o que foi aplicado

| Item | O que mudou |
| --- | --- |
| 1. Página inicial | No desktop, a foto coletiva agora começa depois da coluna de texto: os botões não cobrem mais ninguém. Testado de 1024 a 1920 px. A marcação sobre autorização de imagem saiu. |
| 2. Diretoria executiva | Diretoria e conselho fiscal da gestão 2026–2028, com os nomes e cargos da ata. Nenhum outro dado da ata foi usado. |
| 3. Eixos | Um item só para “Atendimento jurídico e psicológico”. Convite e Pix com botão de copiar logo abaixo do fundo de amparo. Atividades artísticas e teatrais mantidas, com o convite para ver os encontros no Instagram. Banco de currículos mantido como no Instagram. |
| 4. Campanha | Sem selo de fonte e sem abaixo-assinado. Botão amarelo “Construa a campanha com a gente”. A apresentação completa ficou num bloco separado, com botão próprio. |
| 5. Projetos | Elas Fazem Acontecer: “Ver vídeos do projeto no Instagram” no lugar da inscrição. Pé na Escola: botão “Convide o MPM para sua escola” com link de e-mail comum (`mailto:`) e o endereço visível ao lado. |
| 6. Materiais | Só a cartilha (“Cartilha — Escola: não deixe que o machismo comece aqui”) e os relatórios mensais, sem descrições. |
| 7. Participe | Título “Participe do movimento”. “Entre em contato conosco” leva à seção de contato. Pé na Escola com o texto sugerido. “Escrever uma proposta”. Doação pelo Pix sem titular nem CNPJ. |
| 8. Trajetória | Linha do tempo fora do ar (veja “História guardada” abaixo). |
| 9. Agenda | O quadro que juntava encontros, Instagram e relatórios saiu. A seção própria de agenda foi montada, mas depois ficou fora da página (veja abaixo). |
| 10. Onde buscar ajuda | Seção reorganizada (saída rápida no topo, 190 em destaque, depois Ligue 180, Disque 181 e Benvinda, cada um com a instituição nomeada), mas depois ficou fora da página (veja abaixo). |
| 11. Contato | Seção “Fale com o MPM” com e-mail, Instagram e WhatsApp. Sem CNPJ, endereço ou titular do Pix. |
| 12. Geral | Nenhum selo “Fonte externa” ou “Do MPM” na página. |

A pasta dos **relatórios mensais** no Google Drive está compartilhada como “qualquer pessoa com o link: leitor”. Visitantes só conseguem ver, não editar.

## Decisões tomadas sem consulta (revise se discordar)

- **Página única.** Todo o conteúdo está na página inicial, na ordem: abertura, quem somos, eixos, campanha, projetos, participe e contato.
- **Agenda e “Onde buscar ajuda” fora da página**, por decisão da coordenação do site depois da revisão do MPM. Isso contraria os itens 9 e 10 do documento “Ajustes finais”, que pediam para manter as duas seções: confirme com o MPM. As duas estão prontas e guardadas (veja abaixo). A saída rápida saiu junto, porque ficava na seção de ajuda.
- **Menos ícones.** Os ícones decorativos saíram dos eixos, do Participe e dos materiais. Ficaram só os que indicam uma ação: telefone nos botões de ligar, copiar no botão do Pix, saída na saída rápida e os do menu.
- **Quem somos:** a primeira frase do texto já aprovado (“Somos um movimento de mulheres que luta pela garantia dos nossos direitos”) virou o destaque da seção, e o resto do texto ficou em duas colunas. Os conselhos ficaram ao lado, e a diretoria num painel próprio.
- **Contato na cor girassol**, logo antes do rodapé, para ser fácil de achar.
- **Sem vídeo do YouTube nem Google Agenda embutidos**, e por isso sem aviso de cookies. Os conteúdos externos abrem por link.
- **Fontes tipográficas hospedadas no próprio site** (sem Google Fonts), pelo mesmo motivo.
- **Foto da militante** estava espelhada no material original (a frase da camiseta aparecia invertida). O site mostra a foto desespelhada.

## Guardado para depois

### Agenda e Onde buscar ajuda

- **Agenda:** `src/components/Agenda.astro`. Mostra um aviso enquanto não houver datas; para listar encontros, preencha `encontros` no próprio arquivo.
- **Onde buscar ajuda:** `src/components/Ajuda.astro`, dados em `src/data/ajuda.ts`. Saída rápida (botão e Shift três vezes), 190 em destaque, Ligue 180, Disque 181 e Benvinda, com a instituição nomeada em cada um. A seção não diz “fale com o MPM para receber apoio”, porque o MPM orienta indicar primeiro os canais públicos e acolher quem chegar, sem sair buscando casos.

Para voltar com qualquer uma delas, importe o componente em `src/pages/index.astro` (a ajuda também precisa do item “Buscar ajuda” no menu, em `Cabecalho.astro`) e devolva os testes que saíram junto (veja o histórico do git).

### História

A linha do tempo saiu do site a pedido do MPM, até as informações serem confirmadas com outras integrantes. O trabalho continua no repositório:

- página: `src/pages/_historia.astro` (o `_` no começo do nome faz o Astro não publicar a página);
- dados: `src/data/trajetoria.ts`, com capítulos de 1983 a 2026 e as fontes de cada registro;
- componentes: `src/components/ReguaDosAnos.astro` e `src/components/HistoriaResumo.astro`.

Para voltar a publicar, renomeie a página para `historia.astro`, confirme os registros com o MPM e coloque o link no menu.

Pistas que não consegui confirmar:

- 1989: uma nova presidenta eleita, segundo artigo da *Revista Iberoamericana de Bioética* (nº 16, 2021). Não consegui abrir o texto.
- Data de 03/09/1985 como abertura do CNPJ, segundo sites de consulta de empresas. Pode ser a data do cadastro, não da fundação.
- Acervo “Vermelho Carmim” (Fiocruz Minas), sobre o feminismo mineiro: pode ter registros dos anos 1980 e 1990.

## Fontes externas usadas na página

- Câmara Municipal de BH (23/4/2026): BH como única entre as dez maiores cidades sem secretaria da mulher.

As fontes do que está guardado continuam em `src/data/fontes.ts`: Ministério das Mulheres, Prefeitura de BH e Polícia Civil (ajuda); PUC-SP, Senado, Assembleia Legislativa, Vermelho, Sinpro Minas e Revista Fórum (história).
