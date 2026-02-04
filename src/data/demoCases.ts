import { DemoCase } from '../types';

export const demoCases: DemoCase[] = [
  {
    id: 'case-1',
    title: 'High Pain, Normal Tests',
    description: 'Patient reports severe abdominal pain but all objective findings are normal',
    expectedScore: 75,
    data: {
      subjectiveText: 'Patient presents with severe, debilitating abdominal pain rated 9/10 that started 3 weeks ago. Pain is constant, sharp, and prevents any daily activities. Patient states they cannot eat, sleep, or work due to the pain. Reports multiple ER visits. Pain is described as "the worst pain imaginable" and is located in the right lower quadrant.',
      symptoms: [
        { name: 'Abdominal Pain', severity: 9 },
        { name: 'Nausea', severity: 7 },
        { name: 'Fatigue', severity: 8 },
      ],
      timeline: [
        { date: '2024-01-10', event: 'Pain onset', type: 'onset' },
        { date: '2024-01-15', event: 'ER visit - sent home', type: 'visit' },
        { date: '2024-01-22', event: 'Pain worsened', type: 'change' },
        { date: '2024-01-30', event: 'Current visit', type: 'visit' },
      ],
      objectiveSummary: 'Patient appears comfortable, no distress noted. Abdomen soft, non-tender on palpation. No guarding, rebound, or masses. Bowel sounds normal. No fever or tachycardia.',
      structuredFindings: {
        vitals: {
          bp: '118/76',
          hr: '72',
          temp: '36.8',
          rr: '14',
          o2sat: '98',
        },
        labs: [
          { name: 'WBC', value: '7.2', unit: 'K/uL', reference: '4.5-11.0' },
          { name: 'CRP', value: '2.1', unit: 'mg/L', reference: '<10' },
          { name: 'ESR', value: '8', unit: 'mm/hr', reference: '<20' },
          { name: 'Lipase', value: '45', unit: 'U/L', reference: '13-60' },
          { name: 'ALT', value: '22', unit: 'U/L', reference: '7-56' },
        ],
        imaging: 'CT abdomen/pelvis: No acute findings. No masses, obstruction, or inflammation noted. Appendix appears normal.',
      },
    },
  },
  {
    id: 'case-2',
    title: 'Timeline Inconsistency',
    description: 'Symptom timeline does not align with physical exam findings',
    expectedScore: 62,
    data: {
      subjectiveText: 'Patient reports ankle sprain from basketball 2 days ago with immediate severe swelling and inability to bear weight. States ankle "doubled in size" and has been getting progressively worse. Cannot walk without extreme pain.',
      symptoms: [
        { name: 'Ankle Pain', severity: 8 },
        { name: 'Swelling', severity: 9 },
        { name: 'Limited Mobility', severity: 10 },
      ],
      timeline: [
        { date: '2024-01-28', event: 'Injury during basketball', type: 'onset' },
        { date: '2024-01-29', event: 'Swelling increased', type: 'change' },
        { date: '2024-01-30', event: 'Current visit', type: 'visit' },
      ],
      objectiveSummary: 'Mild swelling noted over lateral malleolus. No significant ecchymosis. Patient ambulates with minimal limp. Full range of motion achieved with mild discomfort. No instability on stress testing.',
      structuredFindings: {
        vitals: {
          bp: '124/82',
          hr: '78',
          temp: '37.0',
          rr: '16',
        },
        imaging: 'X-ray ankle: No fracture or dislocation. Joint space normal. Soft tissue swelling minimal.',
      },
    },
  },
  {
    id: 'case-3',
    title: 'Concordant Case (Low Contradiction)',
    description: 'Subjective complaints match objective findings appropriately',
    expectedScore: 15,
    data: {
      subjectiveText: 'Patient reports moderate lower back pain that started after lifting heavy boxes yesterday. Pain is 5/10, worse with movement, improved with rest. Can still perform most daily activities with some discomfort.',
      symptoms: [
        { name: 'Lower Back Pain', severity: 5 },
        { name: 'Stiffness', severity: 4 },
      ],
      timeline: [
        { date: '2024-01-29', event: 'Lifted heavy boxes at work', type: 'trigger' },
        { date: '2024-01-30', event: 'Current visit', type: 'visit' },
      ],
      objectiveSummary: 'Patient moves cautiously but without severe distress. Paraspinal muscle tenderness noted L4-L5 region. Mild spasm present. Straight leg raise negative. Normal gait with slight stiffness. No neurological deficits.',
      structuredFindings: {
        vitals: {
          bp: '128/84',
          hr: '76',
          temp: '36.9',
          rr: '14',
        },
      },
    },
  },
  {
    id: 'case-4',
    title: 'Multiple Vague Symptoms',
    description: 'Non-specific symptom constellation without clear objective correlates',
    expectedScore: 68,
    data: {
      subjectiveText: 'Patient presents with fatigue, brain fog, muscle aches all over, headaches, dizziness, and general malaise for 6 months. Symptoms are constant and severe, affecting all aspects of life. Has seen multiple specialists. Symptoms started after a stressful life event (job loss). Also reports poor sleep and significant anxiety about health.',
      symptoms: [
        { name: 'Fatigue', severity: 9 },
        { name: 'Brain Fog', severity: 8 },
        { name: 'Muscle Aches', severity: 7 },
        { name: 'Headaches', severity: 7 },
        { name: 'Dizziness', severity: 6 },
      ],
      timeline: [
        { date: '2023-07-15', event: 'Job loss (reported trigger)', type: 'trigger' },
        { date: '2023-08-01', event: 'Symptom onset', type: 'onset' },
        { date: '2024-01-30', event: 'Current visit (multiple prior visits)', type: 'visit' },
      ],
      objectiveSummary: 'Patient appears well-nourished, no acute distress. Full neurological exam normal. Musculoskeletal exam shows no tenderness, full ROM. Cardiovascular and respiratory exams normal.',
      structuredFindings: {
        vitals: {
          bp: '116/74',
          hr: '68',
          temp: '36.7',
          rr: '14',
          o2sat: '99',
        },
        labs: [
          { name: 'CBC', value: 'Normal', unit: '', reference: '' },
          { name: 'TSH', value: '2.1', unit: 'mIU/L', reference: '0.4-4.0' },
          { name: 'Vitamin D', value: '32', unit: 'ng/mL', reference: '20-50' },
          { name: 'B12', value: '450', unit: 'pg/mL', reference: '200-900' },
          { name: 'CRP', value: '1.5', unit: 'mg/L', reference: '<10' },
        ],
      },
    },
  },
];
