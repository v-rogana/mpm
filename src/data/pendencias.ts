/**
 * O que ainda precisa ser confirmado com o MPM antes de o site sair do modo revisão.
 * Cada item aparece no ponto da página em que é usado e também na lista final de revisão.
 * Ao resolver um item, atualize o conteúdo e apague a linha daqui e o <Confirmar> correspondente.
 */

export type Pendencia = {
  secao: string;
  /** id da seção da página onde o item aparece */
  ancora: string;
  /** Página onde o item aparece, a partir da raiz do site (ex.: 'historia/'). Sem ela, é a página inicial. */
  pagina?: string;
  texto: string;
};

export const pendencias = {
  fotos: {
    secao: 'Imagens',
    ancora: 'inicio',
    texto:
      'Autorização de uso de imagem das pessoas que aparecem nas fotos (há uma criança na foto coletiva) e crédito de quem fotografou.',
  },
  diretoria: {
    secao: 'Quem somos',
    ancora: 'quem-somos',
    texto:
      'Composição atual da diretoria. Laura Farias como presidenta aparece em notícia da Câmara; Ciano Pina Vaz como segunda secretária veio do modelo anterior. Confirmar nomes, cargos e se cada pessoa quer aparecer.',
  },
  atendimento: {
    secao: 'Eixos de atuação',
    ancora: 'eixos',
    texto:
      'Atendimento jurídico e psicológico: como uma mulher pede esse atendimento (canal, dias e horários) e se há algum custo.',
  },
  fundo: {
    secao: 'Eixos de atuação',
    ancora: 'eixos',
    texto: 'Fundo de amparo a mulheres vítimas de violência: o fundo já existe ou ainda está em criação? Como funciona?',
  },
  curriculos: {
    secao: 'Eixos de atuação',
    ancora: 'eixos',
    texto: 'Banco de currículos: como a pessoa envia o currículo?',
  },
  cultura: {
    secao: 'Eixos de atuação',
    ancora: 'eixos',
    texto: 'Atividades artísticas e teatrais: há turmas ou encontros abertos? Onde e quando acontecem?',
  },
  'elas-fazem-acontecer': {
    secao: 'Projetos',
    ancora: 'projetos',
    texto:
      'Elas Fazem Acontecer: as inscrições estão abertas? Para quem é o programa, o que ele oferece e quando começa?',
  },
  'pe-na-escola': {
    secao: 'Projetos',
    ancora: 'projetos',
    texto: 'Pé na Escola: qual o melhor contato para escolas e universidades? Há custo para a escola?',
  },
  'pix-titular': {
    secao: 'Contribua',
    ancora: 'contribua',
    texto:
      'Nome do titular (e CNPJ, se houver) que aparece ao fazer o Pix, para a pessoa conferir antes de confirmar a doação.',
  },
  agenda: {
    secao: 'Agenda',
    ancora: 'participe',
    texto: 'Próximas datas de encontros, ou o link de uma agenda pública, para mostrar no site.',
  },
  fundacao: {
    secao: 'Nossa história',
    ancora: 'capitulo-1983',
    pagina: 'historia/',
    texto:
      'Data de fundação (10 de junho de 1983): vem de documento histórico guardado pela PUC-SP, não de publicação do MPM.',
  },
  'historia-imprensa': {
    secao: 'Nossa história',
    ancora: 'capitulo-2008',
    pagina: 'historia/',
    texto:
      'Os registros de 2008 a 2014 e de maio de 2025 vêm de notícias (Vermelho, Assembleia Legislativa e Sinpro Minas). Confirmar se o MPM quer mostrá-los e se tem fotos desses momentos.',
  },
  memoria: {
    secao: 'Nossa história',
    ancora: 'memoria',
    pagina: 'historia/',
    texto:
      'Convite para enviar fotos, documentos e lembranças do movimento: o MPM quer receber esse material? Por qual canal?',
  },
  acolhimento: {
    secao: 'Preciso de ajuda',
    ancora: 'falar-com-o-mpm',
    pagina: 'preciso-de-ajuda/',
    texto:
      'Texto para quem procura o MPM em busca de apoio. A orientação recebida foi indicar primeiro os canais públicos e acolher quem chegar, sem o MPM sair buscando casos. Confirmar o texto e o canal (Instagram, e-mail ou WhatsApp).',
  },
  whatsapp: {
    secao: 'Contato',
    ancora: 'contato',
    texto:
      'WhatsApp (31) 99720-6963: veio do modelo anterior e não aparece no Instagram. Confirmar se é o número oficial do MPM ou retirar.',
  },
  'dados-institucionais': {
    secao: 'Contato',
    ancora: 'contato',
    texto: 'CNPJ e endereço da sede (se houver) para o rodapé.',
  },
  logo: {
    secao: 'Imagens',
    ancora: 'inicio',
    texto: 'Arquivo do logo em alta resolução (SVG ou PNG grande). O site usa uma versão pequena tirada do modelo anterior.',
  },
} satisfies Record<string, Pendencia>;

export type PendenciaId = keyof typeof pendencias;
