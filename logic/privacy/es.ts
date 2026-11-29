import type { PrivacyContent } from '../../types/site';
import { es as product } from '../content/es';
import { CONTROLLER_TOKEN, EMAIL_TOKEN } from './tokens';

export const es: PrivacyContent = {
  title: 'Política de privacidad',
  description:
    'Qué datos recopila la app Cecilia, para qué, quién los procesa en nombre de Cecilia, cómo se protegen y cómo acceder a ellos o eliminarlos.',
  effectiveLabel: 'Fecha de entrada en vigor',
  intro:
    'Esta política explica, en lenguaje sencillo, qué datos recopila la app Cecilia, para qué se usan, quién los procesa y qué opciones tienes.',
  sections: [
    {
      id: 'controller',
      heading: 'Quién es responsable',
      blocks: [
        `${CONTROLLER_TOKEN}, desarrollador independiente, es el responsable de tus datos (responsable del tratamiento). Para cualquier pregunta o solicitud sobre privacidad, escribe a ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'collected',
      heading: 'Qué datos recopila Cecilia',
      blocks: [
        'Cecilia recopila solo los siguientes datos:',
        [
          'Datos de la cuenta al iniciar sesión: tu correo electrónico, tu nombre y un identificador interno de usuaria.',
          'El perfil que ingresas: año de nacimiento, duración habitual del ciclo y de la menstruación, objetivo reproductivo, método, idioma, unidad de temperatura y el momento en que aceptaste el aviso médico.',
          'Tus menstruaciones: fechas de inicio y de fin.',
          'Las observaciones diarias que decides registrar: temperatura corporal basal, moco cervical, resultado de la prueba de hormona luteinizante (LH), relaciones sexuales (ninguna, protegidas o sin protección) y una nota de texto libre.',
        ],
      ],
    },
    {
      id: 'purpose',
      heading: 'Para qué usa Cecilia tus datos',
      blocks: [
        'Cecilia usa tus datos solo para ofrecerte la app: mostrar tus registros y calcular tu pronóstico de fertilidad. No se usan para nada más.',
      ],
    },
    {
      id: 'limits',
      heading: 'Lo que Cecilia no hace',
      blocks: [
        [
          'No muestra publicidad.',
          'No usa herramientas de analítica.',
          'No te rastrea entre apps ni sitios web.',
          'No vende ni alquila tus datos.',
          'No comparte tus datos de salud con nadie para publicidad o marketing.',
          'Tus datos de salud no se guardan en iCloud.',
        ],
      ],
    },
    {
      id: 'providers',
      heading: 'Proveedores de servicios',
      blocks: [
        'Estos proveedores de servicios procesan datos en nombre de Cecilia:',
        [
          'WorkOS gestiona el inicio de sesión. Si eliges Google, Microsoft, GitHub o Apple para iniciar sesión, ese proveedor también participa en el inicio de sesión.',
          'Railway aloja el servidor, la base de datos y la app web de Cecilia, donde se guardan tus registros.',
        ],
        'Este sitio web está alojado en Cloudflare Pages y no tiene analítica, formularios ni rastreo.',
      ],
    },
    {
      id: 'security',
      heading: 'Cómo se protegen tus datos',
      blocks: [
        [
          'Las conexiones usan HTTPS.',
          'Tu token de sesión se guarda en el almacenamiento seguro de tu dispositivo: el Llavero (Keychain) en dispositivos Apple y almacenamiento cifrado en Android y en la web. El servidor de Cecilia guarda solo un hash unidireccional (SHA-256) del token.',
          'Cada usuaria puede ver solo sus propios registros.',
        ],
      ],
    },
    {
      id: 'retention',
      heading: 'Cuánto tiempo se guardan los datos y cómo eliminarlos',
      blocks: [
        'Tus datos se guardan mientras exista tu cuenta.',
        'En Configuración → Eliminar cuenta, puedes eliminar tu cuenta de forma permanente. Esto borra de inmediato tu cuenta, tus sesiones, tu perfil, tus menstruaciones y tus observaciones de la base de datos de Cecilia.',
        `También puedes pedir la eliminación escribiendo a ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'rights',
      heading: 'Tus derechos',
      blocks: [
        'Según la Ley General de Protección de Datos de Brasil (Lei Geral de Proteção de Dados, LGPD) y leyes similares del lugar donde vives, puedes pedir:',
        [
          'confirmar si se tratan tus datos;',
          'acceder a tus datos;',
          'corregir tus datos;',
          'eliminar tus datos;',
          'saber con quién se comparten tus datos;',
          'retirar tu consentimiento.',
        ],
        `Para hacer cualquiera de estas solicitudes, escribe a ${EMAIL_TOKEN}.`,
      ],
    },
    {
      id: 'medical',
      heading: 'Nota médica',
      blocks: [product.disclaimer],
    },
    {
      id: 'changes',
      heading: 'Cambios en esta política',
      blocks: [
        'Esta política puede actualizarse. Cuando eso ocurra, cambiará la fecha de entrada en vigor que aparece al inicio de esta página.',
      ],
    },
  ],
};
