import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { mockPatients, type Patient } from '@/lib/mockData';

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchPatients = async () => {
    try {
      setLoading(true);

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 600));

      // Usar dados mockados
      setPatients(mockPatients);
    } catch (error: any) {
      console.error('Error fetching patients:', error);
      toast({
        title: "Erro ao carregar pacientes",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addPatient = async (patientData: Omit<Patient, 'id' | 'created_at' | 'updated_at' | 'patient_code'>) => {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));

      // Generate patient code
      const patientCode = `PAT${Date.now()}`;
      const newPatient: Patient = {
        ...patientData,
        id: Date.now().toString(),
        patient_code: patientCode,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      setPatients(prev => [newPatient, ...prev]);
      toast({
        title: "Sucesso",
        description: "Paciente cadastrado com sucesso!",
      });

      return newPatient;
    } catch (error: any) {
      console.error('Error adding patient:', error);
      toast({
        title: "Erro ao cadastrar paciente",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  const updatePatient = async (id: string, updates: Partial<Patient>) => {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedPatient = {
        ...patients.find(p => p.id === id),
        ...updates,
        updated_at: new Date().toISOString()
      } as Patient;

      setPatients(prev => prev.map(p => p.id === id ? updatedPatient : p));
      toast({
        title: "Sucesso",
        description: "Paciente atualizado com sucesso!",
      });

      return updatedPatient;
    } catch (error: any) {
      console.error('Error updating patient:', error);
      toast({
        title: "Erro ao atualizar paciente",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  const deletePatient = async (id: string) => {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));

      setPatients(prev => prev.filter(p => p.id !== id));
      toast({
        title: "Sucesso",
        description: "Paciente removido com sucesso!",
      });
    } catch (error: any) {
      console.error('Error deleting patient:', error);
      toast({
        title: "Erro ao remover paciente",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return {
    patients,
    loading,
    addPatient,
    updatePatient,
    deletePatient,
    refetch: fetchPatients,
  };
}
