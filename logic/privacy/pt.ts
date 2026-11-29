import type { PrivacyContent } from '../../types/site';
import { pt as product } from '../content/pt';
import { CONTROLLER_TOKEN, EMAIL_TOKEN } from './tokens';

export const pt: PrivacyContent = {
  title: 'Política de privacidade',
  description:
    'Quais dados o aplicativo Cecilia coleta, para quê, quem os trata em nome da Cecilia, como são protegidos e como acessá-los ou excluí-los.',
  effectiveLabel: 'Data de vigência',
  intro:
    'Esta política explica, em linguagem simples, quais dados o aplicativo Cecilia coleta, para que são usados, quem os trata e quais escolhas você tem.',
  sections: [
    {
      id: 'controller',
      heading: 'Quem é o responsável',
      blocks: [
        `${CONTROLLER_TOKEN}, desenvolvedor independente, é o responsável pelos seus dados (o controlador). Para qualquer dúvida ou solicitação sobre privacidade, escreva para ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'collected',
      heading: 'Quais dados a Cecilia coleta',
      blocks: [
        'A Cecilia coleta apenas os seguintes dados:',
        [
          'Dados da conta no login: seu endereço de e-mail, seu primeiro nome e um identificador interno de usuária.',
          'O perfil que você informa: ano de nascimento, duração habitual do ciclo e da menstruação, objetivo reprodutivo, método, idioma, unidade de temperatura e o momento em que você aceitou o aviso médico.',
          'Suas menstruações: datas de início e de fim.',
          'As observações diárias que você escolhe registrar: temperatura basal, muco cervical, resultado do teste de hormônio luteinizante (LH), relação sexual (nenhuma, protegida ou desprotegida) e uma nota de texto livre.',
        ],
      ],
    },
    {
      id: 'purpose',
      heading: 'Para que a Cecilia usa seus dados',
      blocks: [
        'A Cecilia usa seus dados apenas para oferecer o aplicativo: mostrar seus registros e calcular sua previsão de fertilidade. Eles não são usados para mais nada.',
      ],
    },
    {
      id: 'limits',
      heading: 'O que a Cecilia não faz',
      blocks: [
        [
          'Não exibe publicidade.',
          'Não usa ferramentas de análise (analytics).',
          'Não rastreia você entre aplicativos ou sites.',
          'Não vende nem aluga seus dados.',
          'Não compartilha seus dados de saúde com ninguém para publicidade ou marketing.',
          'Seus dados de saúde não são armazenados no iCloud.',
        ],
      ],
    },
    {
      id: 'providers',
      heading: 'Prestadores de serviço',
      blocks: [
        'Estes prestadores de serviço tratam dados em nome da Cecilia:',
        [
          'A WorkOS cuida do login. Se você escolher Google, Microsoft, GitHub ou Apple para entrar, esse provedor também participa do seu login.',
          'A Railway hospeda o servidor, o banco de dados e o aplicativo web da Cecilia, onde seus registros são armazenados.',
        ],
        'Este site é hospedado no Cloudflare Pages e não tem análise de uso, formulários nem rastreamento.',
      ],
    },
    {
      id: 'security',
      heading: 'Como seus dados são protegidos',
      blocks: [
        [
          'As conexões usam HTTPS.',
          'Seu token de sessão fica no armazenamento seguro do seu dispositivo: o Keychain em dispositivos Apple e armazenamento criptografado no Android e na web. O servidor da Cecilia guarda apenas um hash unidirecional (SHA-256) desse token.',
          'Cada usuária só pode ver os próprios registros.',
        ],
      ],
    },
    {
      id: 'retention',
      heading: 'Por quanto tempo os dados são mantidos e como excluí-los',
      blocks: [
        'Seus dados são mantidos enquanto sua conta existir.',
        'Em Configurações → Excluir conta, você pode excluir sua conta permanentemente. Isso remove de imediato sua conta, suas sessões, seu perfil, suas menstruações e suas observações do banco de dados da Cecilia.',
        `Você também pode pedir a exclusão escrevendo para ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'rights',
      heading: 'Seus direitos',
      blocks: [
        'Pela Lei Geral de Proteção de Dados (LGPD) e por leis semelhantes do lugar onde você mora, você pode pedir para:',
        [
          'confirmar se seus dados são tratados;',
          'acessar seus dados;',
          'corrigir seus dados;',
          'excluir seus dados;',
          'saber com quem seus dados são compartilhados;',
          'revogar seu consentimento.',
        ],
        `Para fazer qualquer uma dessas solicitações, escreva para ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'medical',
      heading: 'Nota médica',
      blocks: [product.disclaimer],
    },
    {
      id: 'changes',
      heading: 'Alterações nesta política',
      blocks: [
        'Esta política pode ser atualizada. Quando isso acontecer, a data de vigência no início desta página será alterada.',
      ],
    },
  ],
};
