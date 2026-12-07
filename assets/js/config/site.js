/**
 * Contato da Yara.
 * whatsappNumber: somente dígitos (55 + DDD + número).
 * grupoVipUrl: link de convite do grupo (opcional). Sem link, o botão envia mensagem pedindo para entrar.
 */
export const SITE_CONFIG = {
  whatsappNumber: '5575982106248',
  grupoVipUrl: '',
  // Crie um projeto gratuito em clarity.microsoft.com e cole o ID abaixo.
  clarityProjectId: 'zpb8mywyna',
};

/**
 * Mensagem enviada por cada botão. A chave é o valor de data-wa no HTML.
 */
export const WHATSAPP_MESSAGES = {
  geral:
    'Olá, Yara! Vim pelo seu site e gostaria de falar com você.',
  atendimento:
    'Olá, Yara! Vim pelo seu site e gostaria de consultar os horários disponíveis para agendar minha epilação terapêutica em Irará.',
  cuidar:
    'Olá, Yara! Vim pelo seu site e quero cuidar da minha pele. Gostaria de saber como funciona o seu atendimento de epilação e quais horários você tem disponíveis.',
  'grupo-vip':
    'Olá, Yara! Vim pelo seu site e gostaria de entrar no grupo VIP de clientes.',
  formacao:
    'Olá, Yara! Vim pelo seu site e quero conhecer a Formação VIP em epilação. Pode me enviar os detalhes, o investimento e as próximas datas?',
  'formacao-iniciar':
    'Olá, Yara! Vim pelo seu site e quero aprender epilação. Ainda não tenho experiência. Pode me explicar como funciona a Formação VIP?',
  profissao:
    'Olá, Yara! Vim pelo seu site e quero aprender uma profissão. Gostaria de saber se a Formação VIP em epilação é para mim.',
  'formacao-historia':
    'Olá, Yara! Li sua história no site e fiquei com vontade de começar também. Quero conhecer a Formação VIP em epilação.',
  'formacao-detalhes':
    'Olá, Yara! Vim pelo seu site e quero conversar com você sobre a Formação VIP: meus objetivos, o investimento, as condições e as datas disponíveis.',
  ebook:
    'Olá, Yara! Vim pelo seu site e quero ser avisada do lançamento do e-book "O poder de começar na epilação" em janeiro de 2027.',
  duvida:
    'Olá, Yara! Vim pelo seu site e tenho uma dúvida que não encontrei nas perguntas frequentes:'
};
