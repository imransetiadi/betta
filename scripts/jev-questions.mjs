// Semua pertanyaan untuk Jev (TypeSafe) ada di sini agar mudah diaudit dan diubah.
// Pola: Jev memberi penilaian; kode di audit.mjs yang memutuskan tindakan.

export const MODEL = 'jev-latest';

// Kategori yang pembacanya butuh panduan praktis.
export const PRACTICAL_CATS = new Set(['topik', 'penyakit', 'pakan', 'sirip']);

export function questionsFor(entry) {
  const q = {
    defines_subject: {
      type: 'noul',
      instructions: 'Does `entry.text` say what `entry.title` is?',
      criteria: {
        true: 'A reader learns what the subject is, for example a species and its group, a fin type and its shape, or a disease and its cause.',
        false: 'The text talks around the subject without saying what it is.',
      },
    },
    depth: {
      type: 'score',
      instructions: 'How thoroughly does `entry.text` cover `entry.title` for a hobbyist encyclopedia reader?',
      criteria: [
        'The text is one or two sentences, little more than a definition.',
        'The text gives a few facts but leaves out aspects a reader would obviously ask about.',
        'The text covers the main aspects of the subject with specific facts.',
        'The text covers the subject thoroughly with specific facts, examples, and caveats.',
      ],
    },
    has_specific_facts: {
      type: 'noul',
      instructions: 'Does `entry.text` contain specific facts such as numbers, places, names, or dates about `entry.title`?',
      criteria: {
        true: 'The text names concrete values, for example a size in cm, a river basin, a gene name, or a year.',
        false: 'The text only makes general statements, for example "lives in Asia" or "is popular".',
      },
    },
  };
  if (PRACTICAL_CATS.has(entry.cat)) {
    q.has_practical_steps = {
      type: 'noul',
      instructions: 'Does `entry.text` tell a fish keeper at least one concrete thing to do?',
      criteria: {
        true: 'The text gives an action, for example a temperature to set, a food to give, or a step in breeding or treatment.',
        false: 'The text only describes the subject and gives no action to take.',
      },
    };
  }
  return q;
}

export function stateFor(entry) {
  return {
    note: 'The entry is written in Indonesian. Judge its content, not its language.',
    entry: { title: entry.title, category: entry.cat, summary: entry.summary, facts: entry.facts, text: entry.text },
  };
}

// Ambang Noul: >0.7 ya, <0.3 tidak, di antaranya belum jelas.
export const YES = 0.7, NO = 0.3;
