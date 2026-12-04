/**
 * Textos de la Política de Privacidad y de los Términos y Condiciones.
 *
 * La plataforma opera en Estados Unidos (Texas). Al cambiar un texto, actualizar
 * `LEGAL_UPDATED` y mantener las dos versiones (es/en) equivalentes.
 */

export type LegalDoc = 'privacy' | 'terms';
export type LegalLang = 'es' | 'en';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

export interface LegalDocument {
  title: string;
  updatedLabel: string;
  intro: string;
  sections: LegalSection[];
}

/** Fecha de entrada en vigor (ISO). */
export const LEGAL_UPDATED = '2026-12-03';

export const COMPANY = {
  legalName: 'Curiman Brokers Group LLC',
  address: '2030 N Loop W Fwy #255, Houston, TX 77018, USA',
  phone: '+1 832 303 4137',
  email: 'contact@curimanbrokers.com',
} as const;

const contactItems = (labels: { company: string; address: string; phone: string; email: string }) => [
  `${labels.company}: ${COMPANY.legalName}`,
  `${labels.address}: ${COMPANY.address}`,
  `${labels.phone}: ${COMPANY.phone}`,
  `${labels.email}: ${COMPANY.email}`,
];

const ES_CONTACT = contactItems({ company: 'Empresa', address: 'Dirección', phone: 'Teléfono', email: 'Correo' });
const EN_CONTACT = contactItems({ company: 'Company', address: 'Address', phone: 'Phone', email: 'Email' });

export const LEGAL: Record<LegalLang, Record<LegalDoc, LegalDocument>> = {
  es: {
    privacy: {
      title: 'Política de Privacidad',
      updatedLabel: 'Vigente desde',
      intro:
        'Esta política explica qué datos personales trata Curim (curimbot.com), para qué los usa, con quién los comparte y qué opciones tienes. ' +
        'Si hay diferencias entre esta versión y la versión en inglés, prevalece la versión en inglés.',
      sections: [
        {
          heading: '1. Responsable del tratamiento',
          paragraphs: ['Curim es operado por Curiman Brokers Group LLC, que decide cómo y para qué se tratan los datos personales de la plataforma. Para cualquier consulta o solicitud sobre tus datos:'],
          items: ES_CONTACT,
        },
        {
          heading: '2. A quién aplica',
          paragraphs: [
            'Curim es una herramienta interna para el personal autorizado de Curiman Brokers Group LLC (empleados, agentes y colaboradores). No está dirigida al público ni a menores de 18 años.',
          ],
        },
        {
          heading: '3. Datos que tratamos',
          items: [
            'Cuenta: nombre, correo electrónico, contraseña (guardada solo como hash, nunca en texto legible), foto de perfil opcional, idioma, tema y preferencias de notificación.',
            'Inicio de sesión con Google: nombre, correo, foto e identificador de tu cuenta de Google.',
            'Seguridad: dirección IP, navegador y dispositivo, ubicación aproximada calculada a partir de la IP, fecha y hora de acceso, sesiones activas, alertas de inicio de sesión y, si activas la verificación en dos pasos, su clave cifrada.',
            'Documentos que subes y el texto que se extrae de ellos para que el asistente pueda consultarlos.',
            'Uso del asistente: tus preguntas por texto, las respuestas, las fuentes citadas y el historial de conversaciones.',
            'Voz: el audio se envía en tiempo real a Google para generar la respuesta. Curim no guarda grabaciones ni transcripciones de las conversaciones por voz.',
          ],
        },
        {
          heading: '4. Para qué los usamos',
          items: [
            'Prestar el servicio: autenticarte, mostrarte tus documentos y responder tus preguntas a partir de ellos.',
            'Proteger las cuentas: detectar accesos inusuales, enviarte alertas y ofrecer la verificación en dos pasos.',
            'Enviarte correos del servicio: restablecimiento de contraseña, alertas de seguridad y, si lo activas, el resumen semanal.',
            'Cumplir obligaciones legales y atender requerimientos de autoridades competentes.',
          ],
          paragraphs: ['No vendemos datos personales ni los usamos para publicidad.'],
        },
        {
          heading: '5. Inteligencia artificial',
          paragraphs: [
            'Las respuestas del asistente las genera el modelo Gemini de Google a partir de fragmentos de los documentos a los que tienes acceso. Pueden contener errores: verifica siempre la información en el documento fuente antes de usarla.',
            'Curim no toma decisiones automatizadas que produzcan efectos legales o similares sobre las personas.',
          ],
        },
        {
          heading: '6. Con quién compartimos los datos',
          paragraphs: ['Solo con proveedores que necesitamos para operar el servicio, y únicamente con los datos que cada uno requiere:'],
          items: [
            'Google LLC: modelo de IA Gemini (preguntas, fragmentos de documentos y audio de voz), inicio de sesión con Google y fuentes tipográficas.',
            'Resend: envío de correos del servicio.',
            'ip-api.com: ubicación aproximada a partir de la dirección IP, para las alertas de seguridad.',
            'Nuestro proveedor de alojamiento en la nube, donde funcionan la aplicación y la base de datos.',
            'Autoridades, cuando la ley lo exija, o un sucesor en caso de fusión, adquisición o venta de activos de la empresa.',
          ],
        },
        {
          heading: '7. Documentos privados y compartidos',
          paragraphs: [
            'Los documentos que sube un usuario son privados: solo él puede verlos y consultarlos con el asistente. Los documentos que sube un administrador se publican en la base de conocimiento compartida y están disponibles para todos los usuarios.',
            'Sube solo documentos que tengas autorización para usar. La información no pública de clientes contenida en los documentos se trata como información confidencial de la empresa.',
          ],
        },
        {
          heading: '8. Conservación y eliminación de la cuenta',
          paragraphs: [
            'Conservamos tus datos mientras tu cuenta esté activa. Puedes eliminar tu cuenta en cualquier momento desde Configuración. Al hacerlo:',
          ],
          items: [
            'Se eliminan tu cuenta, tus documentos privados, tu historial con el asistente, tus sesiones, tus preferencias y tus registros de seguridad.',
            'Los documentos que publicaste en la base de conocimiento compartida son información de la empresa: se conservan y pasan a un administrador, que los revisa y decide si mantenerlos, actualizarlos o eliminarlos según las necesidades de la empresa y sus obligaciones legales.',
          ],
        },
        {
          heading: '9. Seguridad',
          paragraphs: [
            'Aplicamos medidas razonables para proteger los datos: conexiones cifradas (HTTPS), contraseñas guardadas como hash, documentos y claves de verificación en dos pasos cifrados, cookies de sesión no accesibles desde JavaScript, verificación en dos pasos opcional y permisos por rol. Ningún sistema es completamente seguro.',
          ],
        },
        {
          heading: '10. Incidentes de seguridad',
          paragraphs: [
            'Si se produce un acceso no autorizado a datos personales, lo notificaremos a las personas afectadas sin demoras injustificadas y, a más tardar, en los 60 días siguientes a confirmarlo, y a la Fiscalía General de Texas cuando corresponda, conforme a la sección 521.053 del Texas Business and Commerce Code.',
          ],
        },
        {
          heading: '11. Tus opciones',
          items: [
            'Ver y corregir tu nombre y correo en Configuración.',
            'Activar o desactivar los correos opcionales en Configuración.',
            'Eliminar tu cuenta desde Configuración.',
            'Pedir una copia de tus datos o hacer cualquier consulta escribiendo a contact@curimanbrokers.com. Respondemos en un plazo máximo de 45 días.',
          ],
          paragraphs: ['Si resides en un estado con derechos de privacidad adicionales, los atenderemos en la medida en que la ley de ese estado se aplique.'],
        },
        {
          heading: '12. Marco legal',
          paragraphs: ['Esta política se rige por las leyes del estado de Texas y las leyes federales de Estados Unidos aplicables, entre ellas:'],
          items: [
            'Texas Identity Theft Enforcement and Protection Act (Texas Business and Commerce Code, capítulo 521): protección de información personal sensible y notificación de incidentes.',
            'Gramm-Leach-Bliley Act (15 U.S.C. § 6801 y siguientes) y las normas de privacidad del Texas Department of Insurance (28 Texas Administrative Code, capítulo 22): información financiera no pública de clientes contenida en los documentos de la corredora.',
            'Texas Data Privacy and Security Act (Texas Business and Commerce Code, capítulo 541), en la medida en que resulte aplicable.',
          ],
        },
        {
          heading: '13. Cambios',
          paragraphs: [
            'Si cambiamos esta política, publicaremos la nueva versión aquí con su fecha de vigencia. Los cambios importantes se avisarán en la aplicación o por correo.',
          ],
        },
      ],
    },
    terms: {
      title: 'Términos y Condiciones',
      updatedLabel: 'Vigentes desde',
      intro:
        'Estos términos regulan el uso de Curim (curimbot.com), operado por Curiman Brokers Group LLC. Al crear una cuenta o usar la plataforma los aceptas. ' +
        'Si hay diferencias entre esta versión y la versión en inglés, prevalece la versión en inglés.',
      sections: [
        {
          heading: '1. Quién puede usar Curim',
          paragraphs: [
            'Curim es una herramienta interna para el personal autorizado de Curiman Brokers Group LLC. Cada cuenta es personal e intransferible. La empresa puede desactivar una cuenta cuando termine la relación laboral o comercial, o si se incumplen estos términos.',
          ],
        },
        {
          heading: '2. Tu cuenta',
          items: [
            'Mantén tu contraseña en secreto y no compartas tu sesión.',
            'Te recomendamos activar la verificación en dos pasos.',
            'Avisa de inmediato a contact@curimanbrokers.com si sospechas un uso no autorizado de tu cuenta.',
          ],
        },
        {
          heading: '3. Uso aceptable',
          paragraphs: ['Usa Curim solo para fines de trabajo. No está permitido:'],
          items: [
            'Subir documentos sin autorización para usarlos, contenido ilegal o archivos con software malicioso.',
            'Compartir con terceros información confidencial de la empresa o de sus clientes obtenida en la plataforma.',
            'Intentar acceder a cuentas o documentos ajenos, vulnerar la seguridad o sobrecargar el servicio.',
            'Extraer información de forma masiva o automatizada.',
          ],
        },
        {
          heading: '4. Documentos',
          paragraphs: [
            'Eres responsable de contar con autorización para los documentos que subes. La información de trabajo que se carga en Curim pertenece a la empresa. Nos autorizas a almacenar, procesar e indexar esos documentos para prestar el servicio.',
            'Los documentos que sube un usuario son privados; los que sube un administrador se comparten con todos los usuarios. Lo que ocurre con tus documentos al eliminar tu cuenta se explica en la Política de Privacidad.',
          ],
        },
        {
          heading: '5. Asistente de inteligencia artificial',
          paragraphs: [
            'Las respuestas del asistente son orientativas y pueden contener errores u omisiones. Verifica siempre la información en el documento fuente. El asistente no sustituye el criterio profesional ni las condiciones de las pólizas, y sus respuestas no deben trasladarse a clientes sin verificarlas.',
          ],
        },
        {
          heading: '6. Propiedad intelectual',
          paragraphs: [
            'La plataforma, su código, su diseño y las marcas de Curiman Brokers Group LLC son propiedad de la empresa o de sus licenciantes. El uso de Curim no te otorga ningún derecho sobre ellos.',
          ],
        },
        {
          heading: '7. Disponibilidad',
          paragraphs: [
            'Procuramos que el servicio esté disponible, pero puede interrumpirse por mantenimiento, fallos técnicos o causas ajenas a nosotros. Podemos modificar o retirar funciones.',
          ],
        },
        {
          heading: '8. Suspensión y eliminación',
          paragraphs: [
            'Podemos suspender o eliminar una cuenta que incumpla estos términos. Puedes eliminar tu cuenta en cualquier momento desde Configuración.',
          ],
        },
        {
          heading: '9. Garantías y responsabilidad',
          paragraphs: [
            'En la máxima medida permitida por la ley, Curim se ofrece "tal cual" y "según disponibilidad", sin garantías de ningún tipo, y Curiman Brokers Group LLC no será responsable de daños indirectos, incidentales o consecuentes derivados del uso de la plataforma o de las respuestas del asistente.',
          ],
        },
        {
          heading: '10. Ley aplicable y jurisdicción',
          paragraphs: [
            'Estos términos se rigen por las leyes del estado de Texas y las leyes federales de Estados Unidos aplicables. Cualquier controversia se someterá a los tribunales estatales o federales con sede en el condado de Harris, Texas.',
          ],
        },
        {
          heading: '11. Cambios',
          paragraphs: [
            'Si cambiamos estos términos, publicaremos la nueva versión aquí con su fecha de vigencia. Si sigues usando Curim después de un cambio, aceptas la nueva versión.',
          ],
        },
        {
          heading: '12. Contacto',
          items: ES_CONTACT,
        },
      ],
    },
  },
  en: {
    privacy: {
      title: 'Privacy Policy',
      updatedLabel: 'Effective',
      intro:
        'This policy explains what personal data Curim (curimbot.com) processes, why, who it is shared with, and what choices you have. ' +
        'If this version and the Spanish version differ, this English version prevails.',
      sections: [
        {
          heading: '1. Who is responsible',
          paragraphs: ['Curim is operated by Curiman Brokers Group LLC, which determines how and why personal data on the platform is processed. For any question or request about your data:'],
          items: EN_CONTACT,
        },
        {
          heading: '2. Who this applies to',
          paragraphs: [
            'Curim is an internal tool for authorized personnel of Curiman Brokers Group LLC (employees, agents and contractors). It is not directed to the public or to anyone under 18.',
          ],
        },
        {
          heading: '3. Data we process',
          items: [
            'Account: name, email address, password (stored only as a hash, never in readable form), optional profile photo, language, theme and notification preferences.',
            'Sign in with Google: name, email, photo and your Google account identifier.',
            'Security: IP address, browser and device, approximate location derived from the IP address, sign-in date and time, active sessions, sign-in alerts and, if you turn on two-step verification, its encrypted key.',
            'Documents you upload and the text extracted from them so the assistant can search them.',
            'Assistant use: your text questions, the answers, the cited sources and your conversation history.',
            'Voice: audio is streamed in real time to Google to generate the answer. Curim does not store recordings or transcripts of voice conversations.',
          ],
        },
        {
          heading: '4. How we use it',
          items: [
            'To provide the service: authenticate you, show you your documents and answer your questions from them.',
            'To protect accounts: detect unusual sign-ins, send you alerts and offer two-step verification.',
            'To send service emails: password resets, security alerts and, if you turn it on, the weekly summary.',
            'To comply with legal obligations and respond to requests from competent authorities.',
          ],
          paragraphs: ['We do not sell personal data or use it for advertising.'],
        },
        {
          heading: '5. Artificial intelligence',
          paragraphs: [
            'Assistant answers are generated by Google\'s Gemini model from excerpts of the documents you have access to. They may contain errors: always check the information in the source document before relying on it.',
            'Curim does not make automated decisions that produce legal or similarly significant effects on individuals.',
          ],
        },
        {
          heading: '6. Who we share data with',
          paragraphs: ['Only with providers we need to run the service, and only with the data each one requires:'],
          items: [
            'Google LLC: the Gemini AI model (questions, document excerpts and voice audio), Sign in with Google, and web fonts.',
            'Resend: delivery of service emails.',
            'ip-api.com: approximate location from IP addresses, for security alerts.',
            'Our cloud hosting provider, where the application and database run.',
            'Authorities when required by law, or a successor in a merger, acquisition or sale of company assets.',
          ],
        },
        {
          heading: '7. Private and shared documents',
          paragraphs: [
            'Documents uploaded by a user are private: only that user can view them and ask the assistant about them. Documents uploaded by an administrator are published to the shared knowledge base and are available to all users.',
            'Upload only documents you are authorized to use. Nonpublic client information contained in documents is treated as confidential company information.',
          ],
        },
        {
          heading: '8. Retention and account deletion',
          paragraphs: [
            'We keep your data while your account is active. You can delete your account at any time from Settings. When you do:',
          ],
          items: [
            'Your account, private documents, assistant history, sessions, preferences and security records are deleted.',
            'Documents you published to the shared knowledge base are company information: they are kept and transferred to an administrator, who reviews them and decides whether to keep, update or delete them based on business needs and legal obligations.',
          ],
        },
        {
          heading: '9. Security',
          paragraphs: [
            'We use reasonable safeguards to protect data: encrypted connections (HTTPS), hashed passwords, encrypted documents and two-step verification keys, session cookies that JavaScript cannot read, optional two-step verification and role-based permissions. No system is completely secure.',
          ],
        },
        {
          heading: '10. Security incidents',
          paragraphs: [
            'If personal data is accessed without authorization, we will notify affected individuals without unreasonable delay and no later than 60 days after confirming it, and the Texas Attorney General when required, as provided in section 521.053 of the Texas Business and Commerce Code.',
          ],
        },
        {
          heading: '11. Your choices',
          items: [
            'View and correct your name and email in Settings.',
            'Turn optional emails on or off in Settings.',
            'Delete your account from Settings.',
            'Request a copy of your data or ask any question by writing to contact@curimanbrokers.com. We respond within 45 days.',
          ],
          paragraphs: ['If you live in a state that grants additional privacy rights, we will honor them to the extent that state\'s law applies.'],
        },
        {
          heading: '12. Legal framework',
          paragraphs: ['This policy is governed by the laws of the State of Texas and applicable United States federal law, including:'],
          items: [
            'Texas Identity Theft Enforcement and Protection Act (Texas Business and Commerce Code, chapter 521): protection of sensitive personal information and breach notification.',
            'Gramm-Leach-Bliley Act (15 U.S.C. § 6801 et seq.) and the Texas Department of Insurance privacy rules (28 Texas Administrative Code, chapter 22): nonpublic financial information of clients contained in the brokerage\'s documents.',
            'Texas Data Privacy and Security Act (Texas Business and Commerce Code, chapter 541), to the extent it applies.',
          ],
        },
        {
          heading: '13. Changes',
          paragraphs: [
            'If we change this policy, we will post the new version here with its effective date. We will announce material changes in the app or by email.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms and Conditions',
      updatedLabel: 'Effective',
      intro:
        'These terms govern the use of Curim (curimbot.com), operated by Curiman Brokers Group LLC. By creating an account or using the platform you accept them. ' +
        'If this version and the Spanish version differ, this English version prevails.',
      sections: [
        {
          heading: '1. Who may use Curim',
          paragraphs: [
            'Curim is an internal tool for authorized personnel of Curiman Brokers Group LLC. Each account is personal and non-transferable. The company may deactivate an account when the employment or business relationship ends, or if these terms are breached.',
          ],
        },
        {
          heading: '2. Your account',
          items: [
            'Keep your password secret and do not share your session.',
            'We recommend turning on two-step verification.',
            'Tell us right away at contact@curimanbrokers.com if you suspect unauthorized use of your account.',
          ],
        },
        {
          heading: '3. Acceptable use',
          paragraphs: ['Use Curim for work purposes only. You may not:'],
          items: [
            'Upload documents you are not authorized to use, unlawful content or files with malicious software.',
            'Share confidential company or client information obtained on the platform with third parties.',
            'Try to access other people\'s accounts or documents, breach security or overload the service.',
            'Extract information in bulk or by automated means.',
          ],
        },
        {
          heading: '4. Documents',
          paragraphs: [
            'You are responsible for being authorized to use the documents you upload. Work information uploaded to Curim belongs to the company. You authorize us to store, process and index those documents to provide the service.',
            'Documents uploaded by a user are private; documents uploaded by an administrator are shared with all users. The Privacy Policy explains what happens to your documents when you delete your account.',
          ],
        },
        {
          heading: '5. AI assistant',
          paragraphs: [
            'Assistant answers are for guidance and may contain errors or omissions. Always check the information in the source document. The assistant does not replace professional judgment or policy terms, and its answers must not be passed on to clients without verification.',
          ],
        },
        {
          heading: '6. Intellectual property',
          paragraphs: [
            'The platform, its code, its design and the trademarks of Curiman Brokers Group LLC belong to the company or its licensors. Using Curim does not give you any rights in them.',
          ],
        },
        {
          heading: '7. Availability',
          paragraphs: [
            'We aim to keep the service available, but it may be interrupted for maintenance, technical failures or causes beyond our control. We may change or remove features.',
          ],
        },
        {
          heading: '8. Suspension and deletion',
          paragraphs: [
            'We may suspend or delete an account that breaches these terms. You can delete your account at any time from Settings.',
          ],
        },
        {
          heading: '9. Warranties and liability',
          paragraphs: [
            'To the fullest extent permitted by law, Curim is provided "as is" and "as available", without warranties of any kind, and Curiman Brokers Group LLC will not be liable for indirect, incidental or consequential damages arising from the use of the platform or the assistant\'s answers.',
          ],
        },
        {
          heading: '10. Governing law and venue',
          paragraphs: [
            'These terms are governed by the laws of the State of Texas and applicable United States federal law. Any dispute will be submitted to the state or federal courts located in Harris County, Texas.',
          ],
        },
        {
          heading: '11. Changes',
          paragraphs: [
            'If we change these terms, we will post the new version here with its effective date. If you keep using Curim after a change, you accept the new version.',
          ],
        },
        {
          heading: '12. Contact',
          items: EN_CONTACT,
        },
      ],
    },
  },
};
