import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { mockMedicalRecords, mockPatients, mockStaff } from '@/lib/mockData';

export interface MedicalRecord {
  id: string;
  patient_id: string;
  doctor_id: string;
  visit_id?: string;
  record_date: string;
  record_type: string;
  chief_complaint?: string;
  history_of_present_illness?: string;
  physical_examination?: string;
  diagnosis?: string;
  treatment?: string;
  medications?: string;
  notes?: string;
  vital_signs?: any;
  attachments?: string[];
  created_at: string;
  updated_at: string;
  patient?: {
    first_name: string;
    last_name: string;
    patient_code: string;
  };
  doctor?: {
    first_name: string;
    last_name: string;
    staff_code: string;
  };
}

export interface CreateMedicalRecordData {
  patient_id: string;
  doctor_id: string;
  visit_id?: string;
  record_type: 'consultation' | 'examination' | 'procedure' | 'surgery' | 'discharge';
  chief_complaint?: string;
  history_of_present_illness?: string;
  physical_examination?: string;
  diagnosis?: string;
  treatment?: string;
  medications?: string;
  notes?: string;
  vital_signs?: any;
  attachments?: string[];
}

export const useMedicalRecords = () => {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchRecords = async () => {
    try {
      setLoading(true);
      setError(null);

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 600));

      // Usar dados mockados
      setRecords(mockMedicalRecords);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch medical records';
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createRecord = async (recordData: CreateMedicalRecordData) => {
    try {
      setError(null);

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));

      const patient = mockPatients.find(p => p.id === recordData.patient_id);
      const doctor = mockStaff.find(s => s.id === recordData.doctor_id);

      const newRecord: MedicalRecord = {
        ...recordData,
        id: Date.now().toString(),
        visit_id: recordData.visit_id || `VIS${Date.now()}`,
        record_date: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        patient: patient ? {
          first_name: patient.first_name,
          last_name: patient.last_name,
          patient_code: patient.patient_code
        } : undefined,
        doctor: doctor ? {
          first_name: doctor.first_name,
          last_name: doctor.last_name,
          staff_code: doctor.registration_number
        } : undefined
      };

      setRecords(prev => [newRecord, ...prev]);

      toast({
        title: "Sucesso",
        description: "Prontuário criado com sucesso!",
      });

      return newRecord;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create medical record';
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
      throw err;
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return {
    records,
    loading,
    error,
    fetchRecords,
    createRecord,
  };
};
