# Revisão do conteúdo com o MPM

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

### Agenda e trajetória
11. **Agenda:** próximas datas, ou link de uma agenda pública.
12. **Data de fundação** (10/06/1983): vem de documento histórico da PUC-SP, não de publicação do MPM.

### Contato
13. **WhatsApp (31) 99720-6963:** veio do modelo anterior e não aparece no Instagram. Confirmar ou retirar.
14. **CNPJ e endereço da sede** (se houver) para o rodapé.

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
- Assembleia Legislativa de MG: reunião preparatória do Sempre Vivas 2026 (2/12/2025).
- Revista Fórum (11/5/2026).
- Ministério das Mulheres (Ligue 180) e Polícia Civil de MG (181).
