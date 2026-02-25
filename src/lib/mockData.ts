// Mock Data para desenvolvimento do Storge Care

// Types
export interface Patient {
  id: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  blood_type?: string;
  allergies?: string;
  medical_history?: string;
  patient_code: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: string;
  appointment_code: string;
  patient_id: string;
  doctor_id: string;
  type: string;
  status: string;
  scheduled_date: string;
  duration_minutes: number;
  notes?: string;
  reason: string;
  created_at: string;
  updated_at: string;
  patient?: {
    first_name: string;
    last_name: string;
    date_of_birth: string;
    phone?: string;
  };
  doctor?: {
    first_name: string;
    last_name: string;
    specialization?: string;
  };
}

export interface DashboardStats {
  totalPatients: number;
  activePatients: number;
  todayAppointments: number;
  occupiedBeds: number;
  totalBeds: number;
  waitingQueue: number;
}

export interface RecentActivity {
  id: string;
  type: string;
  message: string;
  time: string;
  status: string;
}

// Mock Patients
export const mockPatients: Patient[] = [
  {
    id: '1',
    first_name: 'João',
    last_name: 'Silva',
    date_of_birth: '1985-03-15',
    gender: 'Masculino',
    phone: '(11) 98765-4321',
    email: 'joao.silva@email.com',
    address: 'Rua das Flores, 123',
    city: 'São Paulo',
    state: 'SP',
    zip_code: '01234-567',
    emergency_contact_name: 'Maria Silva',
    emergency_contact_phone: '(11) 91234-5678',
    blood_type: 'O+',
    allergies: 'Penicilina',
    medical_history: 'Hipertensão controlada',
    patient_code: 'PAT001',
    status: 'active',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    first_name: 'Maria',
    last_name: 'Santos',
    date_of_birth: '1990-07-22',
    gender: 'Feminino',
    phone: '(11) 97654-3210',
    email: 'maria.santos@email.com',
    address: 'Av. Paulista, 456',
    city: 'São Paulo',
    state: 'SP',
    zip_code: '01310-100',
    emergency_contact_name: 'José Santos',
    emergency_contact_phone: '(11) 99876-5432',
    blood_type: 'A+',
    allergies: 'Dipirona',
    medical_history: 'Asma brônquica',
    patient_code: 'PAT002',
    status: 'active',
    created_at: '2024-01-16T14:30:00Z',
    updated_at: '2024-01-16T14:30:00Z'
  },
  {
    id: '3',
    first_name: 'Pedro',
    last_name: 'Oliveira',
    date_of_birth: '1978-11-08',
    gender: 'Masculino',
    phone: '(11) 96543-2109',
    email: 'pedro.oliveira@email.com',
    address: 'Rua Augusta, 789',
    city: 'São Paulo',
    state: 'SP',
    zip_code: '01304-100',
    emergency_contact_name: 'Ana Oliveira',
    emergency_contact_phone: '(11) 98765-4321',
    blood_type: 'B+',
    allergies: 'Nenhuma',
    medical_history: 'Diabetes tipo 2',
    patient_code: 'PAT003',
    status: 'active',
    created_at: '2024-01-17T09:15:00Z',
    updated_at: '2024-01-17T09:15:00Z'
  },
  {
    id: '4',
    first_name: 'Ana',
    last_name: 'Costa',
    date_of_birth: '1995-05-30',
    gender: 'Feminino',
    phone: '(11) 95432-1098',
    email: 'ana.costa@email.com',
    address: 'Rua Consolação, 321',
    city: 'São Paulo',
    state: 'SP',
    zip_code: '01301-000',
    emergency_contact_name: 'Carlos Costa',
    emergency_contact_phone: '(11) 97654-3210',
    blood_type: 'AB+',
    allergies: 'Lactose',
    medical_history: 'Nenhum',
    patient_code: 'PAT004',
    status: 'active',
    created_at: '2024-01-18T16:45:00Z',
    updated_at: '2024-01-18T16:45:00Z'
  },
  {
    id: '5',
    first_name: 'Carlos',
    last_name: 'Ferreira',
    date_of_birth: '1965-09-12',
    gender: 'Masculino',
    phone: '(11) 94321-0987',
    email: 'carlos.ferreira@email.com',
    address: 'Av. Brigadeiro Faria Lima, 1000',
    city: 'São Paulo',
    state: 'SP',
    zip_code: '01451-001',
    emergency_contact_name: 'Laura Ferreira',
    emergency_contact_phone: '(11) 96543-2109',
    blood_type: 'O-',
    allergies: 'Polen',
    medical_history: 'Problemas cardíacos',
    patient_code: 'PAT005',
    status: 'active',
    created_at: '2024-01-19T11:20:00Z',
    updated_at: '2024-01-19T11:20:00Z'
  }
];

// Mock Appointments
export const mockAppointments: Appointment[] = [
  {
    id: '1',
    appointment_code: 'APT001',
    patient_id: '1',
    doctor_id: '1',
    type: 'Consulta',
    status: 'scheduled',
    scheduled_date: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 30,
    notes: 'Consulta de rotina',
    reason: 'Check-up mensal',
    created_at: '2024-01-20T08:00:00Z',
    updated_at: '2024-01-20T08:00:00Z',
    patient: {
      first_name: 'João',
      last_name: 'Silva',
      date_of_birth: '1985-03-15',
      phone: '(11) 98765-4321'
    },
    doctor: {
      first_name: 'Dr. Roberto',
      last_name: 'Almeida',
      specialization: 'Cardiologia'
    }
  },
  {
    id: '2',
    appointment_code: 'APT002',
    patient_id: '2',
    doctor_id: '2',
    type: 'Exame',
    status: 'scheduled',
    scheduled_date: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 45,
    notes: 'Exame de sangue',
    reason: 'Check-up anual',
    created_at: '2024-01-20T09:00:00Z',
    updated_at: '2024-01-20T09:00:00Z',
    patient: {
      first_name: 'Maria',
      last_name: 'Santos',
      date_of_birth: '1990-07-22',
      phone: '(11) 97654-3210'
    },
    doctor: {
      first_name: 'Dra. Patricia',
      last_name: 'Menezes',
      specialization: 'Clínica Geral'
    }
  },
  {
    id: '3',
    appointment_code: 'APT003',
    patient_id: '3',
    doctor_id: '1',
    type: 'Consulta',
    status: 'completed',
    scheduled_date: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 30,
    notes: 'Paciente compareceu',
    reason: 'Acompanhamento hipertensão',
    created_at: '2024-01-19T14:00:00Z',
    updated_at: '2024-01-19T17:00:00Z',
    patient: {
      first_name: 'Pedro',
      last_name: 'Oliveira',
      date_of_birth: '1978-11-08',
      phone: '(11) 96543-2109'
    },
    doctor: {
      first_name: 'Dr. Roberto',
      last_name: 'Almeida',
      specialization: 'Cardiologia'
    }
  },
  {
    id: '4',
    appointment_code: 'APT004',
    patient_id: '4',
    doctor_id: '3',
    type: 'Retorno',
    status: 'scheduled',
    scheduled_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 20,
    notes: 'Avaliar resultados de exames',
    reason: 'Retorno laboratorial',
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z',
    patient: {
      first_name: 'Ana',
      last_name: 'Costa',
      date_of_birth: '1995-05-30',
      phone: '(11) 95432-1098'
    },
    doctor: {
      first_name: 'Dr. Fernando',
      last_name: 'Costa',
      specialization: 'Pediatria'
    }
  }
];

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalPatients: 1250,
  activePatients: 1089,
  todayAppointments: 47,
  occupiedBeds: 78,
  totalBeds: 100,
  waitingQueue: 12
};

// Mock Recent Activities
export const mockRecentActivities: RecentActivity[] = [
  {
    id: '1',
    type: 'appointment',
    message: 'Novo agendamento criado para João Silva',
    time: 'há 5 min',
    status: 'success'
  },
  {
    id: '2',
    type: 'patient',
    message: 'Paciente Maria Santos cadastrada',
    time: 'há 10 min',
    status: 'success'
  },
  {
    id: '3',
    type: 'bed',
    message: 'Leito 305 liberado',
    time: 'há 15 min',
    status: 'info'
  },
  {
    id: '4',
    type: 'alert',
    message: 'Estoque de paracetamol baixo',
    time: 'há 20 min',
    status: 'warning'
  },
  {
    id: '5',
    type: 'consultation',
    message: 'Consulta do Dr. Roberto finalizada',
    time: 'há 30 min',
    status: 'success'
  }
];

// Mock Medical Staff
export const mockStaff = [
  {
    id: '1',
    first_name: 'Roberto',
    last_name: 'Almeida',
    email: 'roberto.almeida@storgecare.com',
    role: 'Médico',
    specialization: 'Cardiologia',
    registration_number: 'CRM-SP 123456',
    status: 'active',
    phone: '(11) 91234-5678'
  },
  {
    id: '2',
    first_name: 'Patricia',
    last_name: 'Menezes',
    email: 'patricia.menezes@storgecare.com',
    role: 'Médica',
    specialization: 'Clínica Geral',
    registration_number: 'CRM-SP 234567',
    status: 'active',
    phone: '(11) 92345-6789'
  },
  {
    id: '3',
    first_name: 'Fernando',
    last_name: 'Costa',
    email: 'fernando.costa@storgecare.com',
    role: 'Médico',
    specialization: 'Pediatria',
    registration_number: 'CRM-SP 345678',
    status: 'active',
    phone: '(11) 93456-7890'
  },
  {
    id: '4',
    first_name: 'Juliana',
    last_name: 'Santos',
    email: 'juliana.santos@storgecare.com',
    role: 'Enfermeira',
    specialization: 'UTI',
    registration_number: 'COREN-SP 456789',
    status: 'active',
    phone: '(11) 94567-8901'
  }
];

// Mock Beds
export const mockBeds = [
  { id: '1', ward_id: '1', bed_number: '101', status: 'available', type: 'Standard' },
  { id: '2', ward_id: '1', bed_number: '102', status: 'occupied', type: 'Standard' },
  { id: '3', ward_id: '1', bed_number: '103', status: 'occupied', type: 'Standard' },
  { id: '4', ward_id: '2', bed_number: '201', status: 'available', type: 'Premium' },
  { id: '5', ward_id: '2', bed_number: '202', status: 'occupied', type: 'Premium' },
  { id: '6', ward_id: '2', bed_number: '203', status: 'maintenance', type: 'Premium' },
  { id: '7', ward_id: '3', bed_number: '301', status: 'available', type: 'UTI' },
  { id: '8', ward_id: '3', bed_number: '302', status: 'occupied', type: 'UTI' }
];

// Mock Wards
export const mockWards = [
  { id: '1', name: 'Enfermaria A', floor: 1, capacity: 30, status: 'active', available_beds: 18 },
  { id: '2', name: 'Enfermaria B', floor: 1, capacity: 25, status: 'active', available_beds: 15 },
  { id: '3', name: 'UTI', floor: 2, capacity: 10, status: 'active', available_beds: 3 }
];

// Mock Laboratory Tests
export const mockLabTests = [
  {
    id: '1',
    patient_id: '1',
    test_type: 'Hemograma Completo',
    status: 'completed',
    requested_date: '2024-01-18T08:00:00Z',
    completed_date: '2024-01-18T14:00:00Z',
    results: { hemoglobina: '14.5 g/dL', hematócrito: '42%', leucócitos: '7500/mm³' }
  },
  {
    id: '2',
    patient_id: '2',
    test_type: 'Glicemia em Jejum',
    status: 'pending',
    requested_date: '2024-01-20T07:00:00Z',
    completed_date: null,
    results: null
  }
];

// Mock Pharmacy Items
export const mockPharmacyItems = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    category: 'Analgésico',
    stock: 150,
    unit: 'comprimidos',
    min_stock: 50,
    price: 5.50
  },
  {
    id: '2',
    name: 'Amoxicilina 500mg',
    category: 'Antibiótico',
    stock: 80,
    unit: 'cápsulas',
    min_stock: 30,
    price: 12.90
  },
  {
    id: '3',
    name: 'Dipirona 500mg',
    category: 'Analgésico',
    stock: 200,
    unit: 'comprimidos',
    min_stock: 100,
    price: 4.20
  }
];

// Mock Bills
export const mockBills = [
  {
    id: '1',
    patient_id: '1',
    total_amount: 1250.00,
    status: 'pending',
    due_date: '2024-02-01',
    items: [
      { description: 'Consulta', quantity: 1, price: 300.00 },
      { description: 'Exames laboratoriais', quantity: 3, price: 150.00 },
      { description: 'Medicamentos', quantity: 5, price: 80.00 }
    ]
  },
  {
    id: '2',
    patient_id: '2',
    total_amount: 890.00,
    status: 'paid',
    due_date: '2024-01-15',
    items: [
      { description: 'Consulta de rotina', quantity: 1, price: 250.00 },
      { description: 'Vacina Influenza', quantity: 1, price: 80.00 }
    ]
  }
];

// Mock Medical Records - PRONTUÁRIOS COMPLETOS COM EVOLUÇÃO

// PACIENTE: JOÃO SILVA (PAT001) - Evolução de Hipertensão
export const mockMedicalRecords = [
  {
    id: '1',
    patient_id: '1',
    doctor_id: '1',
    visit_id: 'VIS010',
    record_date: '2024-01-20T10:00:00Z',
    record_type: 'consultation',
    chief_complaint: 'Retorno para reavaliação - Cefaleia e PA',
    history_of_present_illness: 'Paciente retorna após 7 dias. Relata melhora significativa da cefaleia (intensidade 3/10). Não apresentou novos episódios de dor de cabeça intensa. PA aferida em casa variando entre 130-140/80-85 mmHg. Boa adesão ao tratamento medicamentoso.',
    physical_examination: 'BEG, LOTE. PA: 132/82 mmHg. FC: 76 bpm. FR: 14 irpm. Temp: 36,6°C.\nPeso: 77,5 kg (-500g)\nCabeça e pescoço: Sem alterações.\nExame neurológico: Sem focos.',
    diagnosis: 'Cefaleia tensional controlada\nHipertensão arterial sistêmica - controle adequado\nBoa evolução clínica',
    treatment: 'Manter esquema atual\nReforçar medidas não farmacológicas\nRetorno em 30 dias para nova avaliação\nSolicitar exames laboratoriais de controle',
    medications: 'Losartana 50mg - 1 comprimido VO 1x/dia (manhã)\nParacetamol 500mg - SOS',
    notes: 'Paciente muito satisfeito com o tratamento. Relata melhora na qualidade de vida e qualidade do sono. Orientado a manter diário de PA. Reclamação leve de tosse seca possivelmente relacionada à Losartana - monitorar.',
    vital_signs: {
      blood_pressure: '132/82',
      heart_rate: '76',
      respiratory_rate: '14',
      temperature: '36.6',
      oxygen_saturation: '98%',
      weight: '77.5',
      height: '175'
    },
    attachments: ['diario_pa_15dias.pdf'],
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z',
    patient: { first_name: 'João', last_name: 'Silva', patient_code: 'PAT001' },
    doctor: { first_name: 'Roberto', last_name: 'Almeida', staff_code: 'CRM-SP 123456' }
  },
  {
    id: '2',
    patient_id: '1',
    doctor_id: '1',
    visit_id: 'VIS009',
    record_date: '2024-01-18T10:00:00Z',
    record_type: 'consultation',
    chief_complaint: 'Paciente relata dor de cabeça persistente há 5 dias, principalmente na região frontal',
    history_of_present_illness: 'Início há 5 dias com dor de caráter latejante, intensidade 7/10. Piora com movimentos bruscos e estresse no trabalho. Associada a náuseas e fotofobia leve. Uso de analgésicos (Dipirona 500mg) sem melhora significativa. PA medida em farmácia: 160/100 mmHg.',
    physical_examination: 'BEG, LOTE. PA: 158/98 mmHg. FC: 88 bpm. FR: 16 irpm. Temp: 36,8°C.\nCabeça e pescoço: Sem alterações. Fundo de olho normotenso.\nNeurológico: Reflexos presentes e simétricos. Sinais meníngeos ausentes.\nExame dos membros: Sem edemas.',
    diagnosis: 'Cefaleia tensional episódica persistente\nHipertensão arterial sistêmica (estágio 2)\nEstresse laboral',
    treatment: 'Orientação sobre mudanças no estilo de vida\nRedução do consumo de sal\nExercícios físicos regulares\nTécnica de relaxamento\nEstresse: consideração de afastamento temporário ou mudança de setor',
    medications: 'Losartana 50mg - 1 comprimido VO 1x/dia (manhã)\nParacetamol 500mg - 1 comprimido VO em caso de dor (máx 4x/dia)\nClonazepam 0,5mg - 1/2 comprimido VO à noite (por 7 dias)',
    notes: 'Paciente orientado a retornar em 7 dias para reavaliação. Em caso de piora dos sintomas, cefaleia em trovoada ou PA > 180/110, procurar serviço de urgência. Conversa realizada sobre estresse no trabalho - paciente relata pressão alta. Encaminhado para psicólogo.',
    vital_signs: {
      blood_pressure: '158/98',
      heart_rate: '88',
      respiratory_rate: '16',
      temperature: '36.8',
      oxygen_saturation: '98%',
      weight: '78',
      height: '175'
    },
    attachments: ['exame_sangue_01_2024.pdf', 'eletrocardiograma.pdf'],
    created_at: '2024-01-18T10:00:00Z',
    updated_at: '2024-01-18T10:00:00Z',
    patient: { first_name: 'João', last_name: 'Silva', patient_code: 'PAT001' },
    doctor: { first_name: 'Roberto', last_name: 'Almeida', staff_code: 'CRM-SP 123456' }
  },
  {
    id: '3',
    patient_id: '1',
    doctor_id: '1',
    visit_id: 'VIS008',
    record_date: '2024-01-15T14:30:00Z',
    record_type: 'examination',
    chief_complaint: 'Check-up preventivo de rotina',
    history_of_present_illness: 'Paciente assintomático, comparece para exame periódico de saúde anual. Refere boa saúde geral. Pratica exercícios físicos 3x/semana (caminhada). Não tabagista. Consumo alcoólico ocasional (2-3 doses/semana). Histórico familiar de HAS (pai) e DM (mãe).',
    physical_examination: 'BEG, LOTE. PA: 138/88 mmHg. FC: 72 bpm. FR: 14 irpm. Temp: 36,5°C. IMC: 25,5 kg/m².\nAusculta cardíaca: Rítmica, bulhas normofonéticas, sem sopros.\nAusculta pulmonar: MV+ bilateral sem ruídos adventícios.\nAbdome: Plano, depressível, indolor à palpação.\nMembros inferiores: Sem edemas.',
    diagnosis: 'Pré-hipertensão\nSobrepeso (IMC 25,5)\nExame físico dentro dos limites da normalidade\nRisco cardiovascular moderado',
    treatment: 'Manter hábitos saudáveis\nReforçar importância de atividade física regular\nReduzir consumo de sal\nModerar consumo de álcool\nPerda de peso recomendada (3-5 kg)\nRepetir exames em 6 meses',
    medications: 'Nenhum medicamento contínuo necessário por enquanto\nMultivitamínico 1x/dia',
    notes: 'Paciente motivado e engajado na saúde. Orientado sobre monitorização da PA. Paciente educado sobre sinais e sintomas de HAS. Hemoglobina glicada: 5,8% (normal). Colesterol total: 220 mg/dL (limítrofe). Encaminhado para nutricionista para reeducação alimentar.',
    vital_signs: {
      blood_pressure: '138/88',
      heart_rate: '72',
      respiratory_rate: '14',
      temperature: '36.5',
      oxygen_saturation: '99%',
      weight: '78',
      height: '175'
    },
    attachments: ['hemograma_completo.pdf', 'perfil_lipidico.pdf', 'glicemia_jejum.pdf', 'hba1c.pdf'],
    created_at: '2024-01-15T14:30:00Z',
    updated_at: '2024-01-15T14:30:00Z',
    patient: { first_name: 'João', last_name: 'Silva', patient_code: 'PAT001' },
    doctor: { first_name: 'Roberto', last_name: 'Almeida', staff_code: 'CRM-SP 123456' }
  },
  {
    id: '4',
    patient_id: '1',
    doctor_id: '1',
    visit_id: 'VIS007',
    record_date: '2023-07-10T09:00:00Z',
    record_type: 'consultation',
    chief_complaint: 'Lombalgia após atividade física',
    history_of_present_illness: 'Paciente iniciou academia há 2 semanas. Após sessão de musculação (exercícios para costas), apresentou dor lombar de início agudo. Dor tipo latejante, intensidade 6/10. Piora com movimentos de flexão e rotação do tronco. Alívio parcial com repouso e analgésicos.',
    physical_examination: 'BEG, LOTE. PA: 130/80 mmHg. FC: 74 bpm. FR: 14 irpm. Temp: 36,4°C.\nInspeção: Postura levemente antálgica.\nPalpação: Dor à palpação de paravertebrais lombares, principalmente L4-L5 bilateral.\nManobras: Lasègue positivo a 45° bilateral.\nForça muscular: Preservada.\nReflexos: Presentes e simétricos.\nSensibilidade: Preservada.',
    diagnosis: 'Lombalgia mecânica aguda\nContratura muscular paravertebral\nDistensão muscular',
    treatment: 'Repouso relativo por 3-5 dias\nCrioterapia local (20 min, 3x/dia)\nExercícios de alongamento suave\nRetorno gradual à atividade física\nOrientação sobre técnica correta de exercícios',
    medications: 'Dipirona 500mg - 1 comprimido VO em caso de dor (máx 4x/dia)\nCiclobenzaprina 5mg - 1 comprimido VO à noite (por 5 dias)\nDiclofenaco sódico 50mg - 1 comprimido VO após almoço (por 5 dias)',
    notes: 'Paciente orientado a evitar carregamento de peso e exercícios de alta intensidade por 7-10 dias. Se a dor não melhorar em 5 dias ou se houver irradiação para membros inferiores, retornar para reavaliação. Encaminhado para fisioterapeuta.',
    vital_signs: {
      blood_pressure: '130/80',
      heart_rate: '74',
      respiratory_rate: '14',
      temperature: '36.4',
      oxygen_saturation: '99%',
      weight: '79',
      height: '175'
    },
    attachments: ['raio_lombar.pdf'],
    created_at: '2023-07-10T09:00:00Z',
    updated_at: '2023-07-10T09:00:00Z',
    patient: { first_name: 'João', last_name: 'Silva', patient_code: 'PAT001' },
    doctor: { first_name: 'Roberto', last_name: 'Almeida', staff_code: 'CRM-SP 123456' }
  },
  {
    id: '5',
    patient_id: '1',
    doctor_id: '2',
    visit_id: 'VIS006',
    record_date: '2023-04-05T11:00:00Z',
    record_type: 'consultation',
    chief_complaint: 'Faringite aguda - dor de garganta e febre',
    history_of_present_illness: 'Paciente refere início súbito de dor faríngea há 2 dias, associada a febre (38,5°C), odinofagia e dificuldade para deglutir. Tosse seca presente. Coriza discreta. Sem dispneia. Sem mialgia generalizada. Contato familiar com virose respiratória.',
    physical_examination: 'REG. PA: 128/82 mmHg. FC: 84 bpm. FR: 16 irpm. Temp: 38,2°C.\nOrofaringe: Hiperemia, tonsilas aumentadas de volume, sem exsudato.\nCervicais: Gânglios cervicais posteriores palpáveis e dolorosos.\nAusculta pulmonar: MV+ sem ruídos adventícios.\nDemais segmentos: sem alterações.',
    diagnosis: 'Faringite aguda viral\nSíndrome gripal leve',
    treatment: 'Hidratação abundante\nRepouso relativo\nAlimentação pastosa\nLavagem nasal com soro fisiológico\nUmidificar ambiente',
    medications: 'Paracetamol 750mg - 1 comprimido VO 6/6h (se febre ou dor)\nBenegrip (anti-histamínico) - 10ml VO 12/12h por 5 dias',
    notes: 'Orientado sobre sinais de alerta: febre > 39°C, dispneia, dor torácica, dor de garganta > 7 dias. Retorno espontâneo se piora. Paciente educado sobre medidas de prevenção de transmissão (higienização, isolamento).',
    vital_signs: {
      blood_pressure: '128/82',
      heart_rate: '84',
      respiratory_rate: '16',
      temperature: '38.2',
      oxygen_saturation: '97%',
      weight: '79',
      height: '175'
    },
    attachments: [],
    created_at: '2023-04-05T11:00:00Z',
    updated_at: '2023-04-05T11:00:00Z',
    patient: { first_name: 'João', last_name: 'Silva', patient_code: 'PAT001' },
    doctor: { first_name: 'Patricia', last_name: 'Menezes', staff_code: 'CRM-SP 234567' }
  },
  {
    id: '3',
    patient_id: '2',
    doctor_id: '2',
    visit_id: 'VIS003',
    record_date: '2024-01-19T09:00:00Z',
    record_type: 'consultation',
    chief_complaint: 'Paciente refere chiado no peito e falta de ar aos esforços, principalmente em dias frios',
    history_of_present_illness: 'História de asma brônquica desde infância. Sintomas exacerbados nos últimos 15 dias devido a mudança brusca de temperatura. Usa Bombinha de resgate 3-4x/dia. Negita febre ou dor torácica.',
    physical_examination: 'REG, BEM. PA: 120/75 mmHg. FC: 92 bpm. FR: 22 irpm. Temp: 36,6°C.\nAusculta pulmonar: MV+ com sibilos difusos, principalmente em bases. Expiração prolongada.\nAusculta cardíaca: Rítmica, bulhas normofonéticas.\nExtremidades: Sem edema.',
    diagnosis: 'Crise asmática moderada\nRinite alérgica',
    treatment: 'Beclometasona 250mcg - 2 inalações 2x/dia\nSalbutamol 100mcg - SOS (máx 4x/dia)\nLavagem nasal com soro fisiológico\nHidratação adequada',
    medications: 'Prednisona 20mg - 1 comprimido VO 1x/dia por 5 dias\nMontelucaste 10mg - 1 comprimido VO à noite',
    notes: 'Paciente orientada sobre técnica correta de inalação. Plano de ação para crises discutido. Encaminhada para alergologista.',
    vital_signs: {
      blood_pressure: '120/75',
      heart_rate: '92',
      respiratory_rate: '22',
      temperature: '36.6',
      oxygen_saturation: '95%',
      weight: '62',
      height: '165'
    },
    attachments: ['espirometria.pdf'],
    created_at: '2024-01-19T09:00:00Z',
    updated_at: '2024-01-19T09:00:00Z',
    patient: {
      first_name: 'Maria',
      last_name: 'Santos',
      patient_code: 'PAT002'
    },
    doctor: {
      first_name: 'Patricia',
      last_name: 'Menezes',
      staff_code: 'CRM-SP 234567'
    }
  },
  {
    id: '4',
    patient_id: '3',
    doctor_id: '1',
    visit_id: 'VIS004',
    record_date: '2024-01-17T16:00:00Z',
    record_type: 'consultation',
    chief_complaint: 'Avaliação de controle glicêmico - Diabetes tipo 2',
    history_of_present_illness: 'Paciente diabético há 8 anos. Em uso de Metformina 1g 2x/dia. Refere glicemias de jejum entre 140-180 mg/dL. Queixas de poliúria e polidipsia ocasionais. Nega hipoglicemias.',
    physical_examination: 'BEG, LOTE. PA: 150/95 mmHg. FC: 84 bpm. FR: 16 irpm. Temp: 36,7°C. IMC: 29,8 kg/m².\nPele: Pequenas lesões em região maleolar bilateral.\nExame neurológico: Sensibilidade preservada em membros inferiores.',
    diagnosis: 'Diabetes Mellitus tipo 2 - controle inadequado\nHipertensão arterial sistêmica\nObesidade grau I\nPé diabético - estágio inicial',
    treatment: 'Ajuste esquema medicamentoso\nPlano alimentar rigoroso\nCuidados com os pés\nOrientação sobre automonitorização',
    medications: 'Metformina 850mg - 1 comprimido VO 2x/dia (almoço e jantar)\nGlibenclamida 5mg - 1 comprimido VO 1x/dia (café da manhã)\nEnalapril 10mg - 1 comprimido VO 1x/dia\nAAS 100mg - 1 comprimido VO após almoço',
    notes: 'Hemoglobina glicada solicitada (resultado: 8,2%). Encaminhado para oftalmologista (retinopatia). Nutricionista agendada. Retorno em 30 dias.',
    vital_signs: {
      blood_pressure: '150/95',
      heart_rate: '84',
      respiratory_rate: '16',
      temperature: '36.7',
      oxygen_saturation: '97%',
      weight: '92',
      height: '175'
    },
    attachments: ['hba1c_jan2024.pdf', 'microalbuminuria.pdf'],
    created_at: '2024-01-17T16:00:00Z',
    updated_at: '2024-01-17T16:00:00Z',
    patient: {
      first_name: 'Pedro',
      last_name: 'Oliveira',
      patient_code: 'PAT003'
    },
    doctor: {
      first_name: 'Roberto',
      last_name: 'Almeida',
      staff_code: 'CRM-SP 123456'
    }
  }
];

