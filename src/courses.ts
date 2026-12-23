import type { CourseId, Grade } from './types';

export interface CourseMeta {
  id: CourseId;
  name: string;
  short: string;
  emoji: string;
  tagline: string;
  competences: string[];
  color: string;
  dark: string;
  soft: string;
}

export const COURSE_ORDER: CourseId[] = ['matematica', 'comunicacion', 'ingles', 'ciencias', 'historia'];

export const COURSES: Record<CourseId, CourseMeta> = {
  matematica: {
    id: 'matematica',
    name: 'Matemática',
    short: 'mat',
    emoji: '🧮',
    tagline: 'Resuelvo retos con números',
    competences: [
      'Resuelve problemas de cantidad',
      'Resuelve problemas de regularidad, equivalencia y cambio',
      'Resuelve problemas de forma, movimiento y localización',
      'Resuelve problemas de gestión de datos e incertidumbre',
    ],
    color: '#1EA7A0',
    dark: '#147D78',
    soft: '#D9F3F1',
  },
  comunicacion: {
    id: 'comunicacion',
    name: 'Comunicación',
    short: 'com',
    emoji: '📖',
    tagline: 'Leo, comprendo y me expreso',
    competences: ['Se comunica oralmente en su lengua materna', 'Lee diversos tipos de textos escritos', 'Escribe diversos tipos de textos'],
    color: '#C83E4D',
    dark: '#9B2C3A',
    soft: '#FBE4E6',
  },
  ingles: {
    id: 'ingles',
    name: 'Inglés',
    short: 'ing',
    emoji: '💬',
    tagline: 'Aprendo palabras y frases en inglés',
    competences: ['Se comunica oralmente en inglés como lengua extranjera', 'Lee textos breves en inglés', 'Escribe palabras y frases sencillas'],
    color: '#3B82C4',
    dark: '#2A6299',
    soft: '#DCECF9',
  },
  ciencias: {
    id: 'ciencias',
    name: 'Ciencia y Tecnología',
    short: 'cie',
    emoji: '🔬',
    tagline: 'Indago y descubro el mundo',
    competences: [
      'Indaga mediante métodos científicos',
      'Explica el mundo físico basándose en conocimientos científicos',
      'Diseña y construye soluciones tecnológicas',
    ],
    color: '#3FA34D',
    dark: '#2C7A38',
    soft: '#DDF2DF',
  },
  historia: {
    id: 'historia',
    name: 'Historia del Perú',
    short: 'his',
    emoji: '🏺',
    tagline: 'Descubro quién soy y de dónde vengo',
    competences: ['Construye interpretaciones históricas', 'Gestiona responsablemente el espacio y el ambiente', 'Convive y participa democráticamente'],
    color: '#E0A11B',
    dark: '#A66E08',
    soft: '#FDF0D2',
  },
};

export const GRADES: { grade: Grade; label: string; title: string; desc: string }[] = [
  { grade: 1, label: '1.°', title: 'Primero de primaria', desc: 'Cuento, leo mis primeras palabras y descubro el mundo.' },
  { grade: 2, label: '2.°', title: 'Segundo de primaria', desc: 'Sumo, leo cuentos cortos y hago nuevas preguntas.' },
  { grade: 3, label: '3.°', title: 'Tercero de primaria', desc: 'Multiplico, comprendo textos y conozco culturas antiguas.' },
  { grade: 4, label: '4.°', title: 'Cuarto de primaria', desc: 'Fracciones, ideas principales y el gran Imperio Inca.' },
  { grade: 5, label: '5.°', title: 'Quinto de primaria', desc: 'Decimales, porcentajes, opiniones y nuestra historia republicana.' },
];

export const gradeLabel = (grade: Grade) => `${grade}.° de primaria`;
