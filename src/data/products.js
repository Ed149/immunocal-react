import clasico from '../assets/immunocal-clasico.jpg';
import platinum from '../assets/immunocal-platinum.jpg';
import optimizer from '../assets/immunocal-optimizer.png';

export const PRODUCTS = [
  {
    id: 'immunocal',
    tab: 'Immunocal',
    name: 'Immunocal',
    theme: 'blue',
    dot: 'var(--blue)',
    image: clasico,
    alt: 'Caja de Immunocal Clásico',
    tag: 'Clásico · Original',
    kicker: 'La base de todo',
    description:
      'El precursor de glutatión más respaldado del mundo. Proteína de suero no desnaturalizada, patentada y con el mayor valor biológico.',
    benefits: [
      ['🧬', 'Eleva el glutatión intracelular de forma natural'],
      ['🛡️', 'Fortalece el sistema inmunológico'],
      ['💪', 'Apoya fuerza y masa muscular'],
      ['✨', 'Poderoso antioxidante celular'],
      ['🌊', 'Apoya la desintoxicación profunda'],
      ['✅', 'Registrado FDA · PDR · Health Canada'],
    ],
    idealFor:
      'cualquier persona que quiera fortalecer sus defensas, deportistas y como punto de partida de cualquier combinación.',
    cta: 'Pedir Immunocal',
    message: 'quiero información sobre Immunocal Clásico',
  },
  {
    id: 'platinum',
    tab: 'Platinum',
    name: 'Immunocal Platinum',
    theme: 'gold',
    dot: 'var(--gold-2)',
    image: platinum,
    alt: 'Caja de Immunocal Platinum',
    tag: 'Fórmula avanzada',
    best: '⭐ Más popular',
    kicker: 'Soporte de élite',
    description:
      'Toda la potencia del Clásico más los complejos CMP™ y RMF™ para un soporte inmunológico avanzado y personas con condiciones crónicas.',
    benefits: [
      ['🔬', 'CMP™: péptidos moduladores de citoquinas'],
      ['⚖️', 'RMF™: equilibrio del pH corporal'],
      ['🦴', 'Soporte óseo y antiinflamatorio'],
      ['⏳', 'Protege contra el envejecimiento celular'],
      ['👵', 'Ideal para adultos mayores'],
      ['🚫', 'Sin gluten, azúcar ni lactosa'],
    ],
    idealFor:
      'adultos mayores, personas con desgaste crónico y quienes buscan el máximo nivel de soporte.',
    cta: 'Pedir Platinum',
    message: 'quiero información sobre Immunocal Platinum',
  },
  {
    id: 'optimizer',
    tab: 'Optimizer',
    name: 'Immunocal Optimizer',
    theme: 'green',
    dot: 'var(--green)',
    image: optimizer,
    alt: 'Envase de Immunocal Optimizer',
    tag: 'Potenciador',
    kicker: 'Activa tus defensas',
    description:
      'Activa la vía NrF2, el interruptor epigenético que potencia la acción de todos tus antioxidantes de forma simultánea.',
    benefits: [
      ['🥦', 'Sulforafano de brócoli que activa NrF2'],
      ['🛡️', 'Selenio + glutatión: defensa máxima'],
      ['🍓', '50+ superalimentos rojos y verdes'],
      ['🌊', 'Potencia los efectos de desintoxicación'],
      ['🍋', 'Sabor cítrico, uso diario seguro'],
      ['✅', 'Registro INVIMA'],
    ],
    idealFor: 'complementar Immunocal o Platinum y multiplicar su efecto antioxidante.',
    cta: 'Pedir Optimizer',
    message: 'quiero información sobre Immunocal Optimizer',
  },
];

// true = incluye, false = no incluye, string = texto
export const COMPARISON = [
  ['Eleva el glutatión', true, true, true],
  ['Proteína de suero patentada', true, true, false],
  ['Complejos CMP™ y RMF™', false, true, false],
  ['Activa la vía NrF2', false, false, true],
  ['Soporte óseo / antiinflamatorio', false, true, false],
  ['Superalimentos + selenio', false, false, true],
  ['Ideal para', 'Todos, deportistas', 'Adultos mayores, casos crónicos', 'Combinar con cualquiera'],
];

export const STEPS = [
  { num: '01', color: '#8fb0ff', title: 'Produce', product: 'Immunocal', text: 'entrega los precursores para que tus células fabriquen glutatión.' },
  { num: '02', color: 'var(--gold-2)', title: 'Protege', product: 'Platinum', text: 'añade CMP™ y RMF™ para equilibrio, huesos y soporte avanzado.' },
  { num: '03', color: '#4fd6a0', title: 'Activa', product: 'Optimizer', text: 'enciende la vía NrF2 y multiplica la acción antioxidante.' },
];
