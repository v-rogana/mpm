# Revisão do conteúdo com o MPM

> **Branch `nova-versao`:** nova versão do site, publicada em https://v-rogana.github.io/mpm/nova/ ao lado da versão atual (https://v-rogana.github.io/mpm/). As mudanças desta versão estão em “Nova versão: o que mudou”, no fim deste arquivo.

Este site está em **modo revisão** (`modoRevisao: true` em `src/config.ts`). Nesse modo:

- cada ponto pendente aparece na página com a marcação **“A confirmar”**;
- uma faixa amarela no topo avisa que é uma versão para revisão;
- a lista completa aparece no fim da página;
- os buscadores são orientados a não indexar o site (`noindex`).

Quando o MPM aprovar tudo, mude `modoRevisao` para `false`.

## Como as informações foram tratadas

| Origem | Como aparece no site |
| --- | --- |
| Instagram @mpm_bh e materiais do link da bio (Canva, Google Drive, formulário) | Selo **“Do MPM”** com link para a publicação |
| Qualquer outra fonte (Câmara, Prefeitura, ALMG, Senado, PUC-SP, imprensa) | Selo **“Fonte externa”** com link para a fonte |
| Modelo anterior (`MPM-Proposta-de-Inovacoes.html`) sem confirmação pública | Marcado como **“A confirmar”** |

A lista central de fontes fica em `src/data/fontes.ts`; a de pendências, em `src/data/pendencias.ts`.

## Pontos a confirmar

### Imagens
1. **Autorização de uso de imagem** das pessoas nas fotos (há uma criança na foto coletiva) e crédito de quem fotografou.
2. **Logo em alta resolução** (SVG ou PNG grande). O site usa uma versão de 160 px tirada do modelo anterior.

### Quem somos
3. **Diretoria atual.** Laura Farias como presidenta aparece em notícia da Câmara (27/11/2025). Ciano Pina Vaz como segunda secretária veio do modelo anterior. Confirmar nomes, cargos e se cada pessoa quer aparecer.

### Eixos de atuação
4. **Atendimento jurídico e psicológico:** como uma mulher pede esse atendimento (canal, dias, horários) e se há custo.
5. **Fundo de amparo:** já existe ou está em criação? Como funciona?
6. **Banco de currículos:** como a pessoa envia o currículo?
7. **Atividades artísticas e teatrais:** há turmas ou encontros abertos? Onde e quando?

### Projetos
8. **Elas Fazem Acontecer:** inscrições abertas? Para quem é, o que oferece e quando começa?
9. **Pé na Escola:** melhor contato para escolas e universidades; há custo para a escola?

### Contribua
10. **Pix:** nome do titular (e CNPJ, se houver) que aparece ao fazer o Pix, para a pessoa conferir antes de doar.

### Agenda e história
11. **Agenda:** próximas datas, ou link de uma agenda pública.
12. **Data de fundação** (10/06/1983): vem de documento histórico da PUC-SP, não de publicação do MPM.
13. **Registros de 2008 a 2014 e de maio de 2025** vêm de notícias (Vermelho, Assembleia Legislativa e Sinpro Minas). O MPM quer mostrá-los? Tem fotos desses momentos?
14. **Convite para enviar fotos, documentos e lembranças** na página Nossa história: o MPM quer receber esse material? Por qual canal?

### Preciso de ajuda
15. **Texto para quem procura o MPM em busca de apoio.** A orientação recebida foi indicar primeiro os canais públicos e acolher quem chegar, sem o MPM sair buscando casos. Confirmar o texto e o canal (Instagram, e-mail ou WhatsApp).

### Contato
16. **WhatsApp (31) 99720-6963:** veio do modelo anterior e não aparece no Instagram. Confirmar ou retirar.
17. **CNPJ e endereço da sede** (se houver) para o rodapé.

## Decisões tomadas sem consulta (revise se discordar)

- **Eixos de atuação** reescritos a partir da publicação de 1º/06/2025 no Instagram, com todas as ações listadas em cada eixo (o modelo anterior resumia e escondia o conteúdo em abas).
- **Texto de apresentação** montado com frases do próprio MPM: bio do Instagram, publicações “Conheça nossos eixos”, “Faça parte” e “Contribua”, e a apresentação da campanha.
- **Contato principal** passou a ser a mensagem no privado do Instagram, porque é o canal que o MPM indica nas publicações.
- **Foto da militante** estava espelhada no material original (a frase da camiseta aparecia invertida). O site mostra a foto desespelhada.
- **Sem vídeo do YouTube nem Google Agenda embutidos**, e por isso sem aviso de cookies. Os conteúdos externos abrem por link. Isso deixa o site mais leve e evita coleta de dados por terceiros.
- **Fontes tipográficas hospedadas no próprio site** (sem Google Fonts), pelo mesmo motivo.
- **Botão “Sair rápido desta página”** na seção de ajuda, para quem precisa fechar o site com segurança.
- Itens do modelo anterior que **não consegui verificar** (link das sugestões ao PPAG na Câmara e gravação no YouTube) ficaram de fora. A participação no PPAG aparece pela matéria da Revista Fórum.

## Fontes externas usadas

- CEDIC PUC-SP, Coleção Movimento de Mulheres: fundação em 10/06/1983 e caráter da entidade.
- Senado Federal, documentos da CPMI da Violência contra a Mulher (abr. 2012): documento do MPM e da UBM/MG.
- Prefeitura de BH: caderno de propostas da V Conferência Municipal (jul. 2025), notícia da Conferência Livre (6/8/2025) e página do Benvinda (atualizada em 20/8/2026).
- Câmara Municipal de BH: notícias de 27/11/2025 e 23/4/2026.
- Vermelho: ato pelo Espaço Mulher (21/11/2008) e eleição da direção do MPM para 2013–2015 (22/5/2013).
- Assembleia Legislativa de MG: Comissão Especial da Violência contra a Mulher (17/4/2012) e audiência sobre pobreza menstrual (27/5/2025).
- Sinpro Minas: atividades do 8 de Março de 2014 na Praça Sete (6/3/2014).
- Assembleia Legislativa de MG: reunião preparatória do Sempre Vivas 2026 (2/12/2025).
- Revista Fórum (11/5/2026).
- Ministério das Mulheres (Ligue 180) e Polícia Civil de MG (181).

## Nova versão: o que mudou

Decisões tomadas sem consulta (revise se discordar):

- **História em página própria** (`/historia/`), em ordem do mais antigo para o mais recente, dividida em capítulos: 1983 a 1989, 2008 a 2014, 2025 e 2026. A página inicial ganhou uma chamada logo depois de “Quem somos”.
- **Régua dos anos:** um traço por ano desde 1983. Os períodos com registros ficam em amarelo; os anos sem registro ficam apagados. Os capítulos viram atalhos.
- **Anos sem registro aparecem como “registros a reunir”** (1990 a 2007 e 2015 a 2024), com convite para enviar fotos e lembranças. A ideia é deixar claro que falta documentar esses anos neste site, e não que o MPM ficou parado.
- **Nomes de ex-dirigentes ficaram de fora.** As notícias citam quem presidiu o MPM em 2012 e quem assumiu em 2013. Se o MPM quiser, dá para fazer uma galeria de presidentas com os nomes confirmados.
- **Sem números de impacto**, porque o MPM não tem essas métricas.
- **O filtro por origem saiu da linha do tempo.** Ele quebrava a leitura da história. Cada registro continua com o selo “Do MPM” ou “Fonte externa”.
- **Página “Preciso de ajuda”** (`/preciso-de-ajuda/`): primeiro o 190 e os serviços públicos, depois “Falar com o MPM”, seguindo a orientação de que os canais do Estado vêm primeiro e de que o MPM acolhe quem chegar, mas não está buscando casos.
- **Sem formulário para pedidos de apoio.** Um formulário guardaria dados sensíveis (relatos de violência) num serviço de terceiros e criaria uma fila de pedidos que o MPM disse não ter como atender. O contato fica pelo Instagram e pelo e-mail.
- **Saída rápida** com botão fixo no canto da página de ajuda e atalho de teclado (Shift três vezes), como no GOV.UK. A página explica que a saída rápida não apaga o histórico.
- **“Próximos encontros”** foi para a seção “Faça parte”.
- **Menu:** o item “Trajetória” virou “História”, e “Buscar ajuda” virou “Preciso de ajuda”, que agora leva à página própria.

Pistas que não consegui confirmar e ficaram de fora:

- 1989: uma nova presidenta eleita, segundo artigo da *Revista Iberoamericana de Bioética* (nº 16, 2021). Não consegui abrir o texto.
- Data de 03/09/1985 como abertura do CNPJ, segundo sites de consulta de empresas. Pode ser a data do cadastro, não da fundação.
- Acervo “Vermelho Carmim” (Fiocruz Minas), sobre o feminismo mineiro: pode ter registros dos anos 1980 e 1990.
