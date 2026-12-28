import { EMAIL } from '../config/site';

import { preguntasPaginas } from '../config/preguntas-paginas';

export interface Pregunta {
  question: string;
  answer: string;
}

export function stripTags(value: string) {
  return value.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

export function completarFaq(items: Pregunta[] = [], pathname: string): Pregunta[] {
  const ruta = pathname.replace(/^\/|\/$/g, '').replace(/^404\.html$/, '404') || '/';
  return [...items, ...(preguntasPaginas[ruta] ?? [])].map(({ question, answer }) => ({
    question: stripTags(question), answer: stripTags(answer),
  }));
}

export const preguntasPrivacidad: Pregunta[] = [
  { question: '¿Qué datos de contacto se recaban al solicitar una cotización?', answer: 'El aviso contempla nombre completo, nombre de la empresa, correo electrónico y número de teléfono. También se solicita la dirección de entrega cuando aplica.' },
  { question: '¿Por qué medios puedo proporcionar mis datos?', answer: 'Puede hacerlo directamente mediante el formulario de cotización, por correo electrónico, por teléfono o por WhatsApp.' },
  { question: '¿Para qué se utilizan los datos de una cotización?', answer: 'Para atender su solicitud, dar seguimiento a pedidos y entregas, brindar asesoría técnica y enviar información sobre productos y servicios que puedan interesarle.' },
  { question: '¿Cuándo se recaba la dirección de entrega?', answer: 'Se incluye entre los datos personales cuando aplica una entrega.' },
  { question: '¿Qué significan las siglas ARCO?', answer: 'Se refieren a sus derechos de acceso, rectificación, cancelación y oposición al tratamiento de sus datos personales.' },
  { question: '¿Dónde puedo solicitar la rectificación de mis datos?', answer: `Para ejercer sus derechos ARCO, escriba a ${EMAIL}.` },
  { question: '¿Puedo revocar mi consentimiento?', answer: `Puede solicitar la revocación de su consentimiento por correo electrónico a ${EMAIL}.` },
  { question: '¿Dónde se publican los cambios a este aviso?', answer: 'Las modificaciones y actualizaciones se publican en la página del Aviso de Privacidad de este sitio.' },
];
