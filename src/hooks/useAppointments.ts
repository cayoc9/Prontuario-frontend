import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { mockAppointments, mockStaff, mockPatients, type Appointment } from '@/lib/mockData';

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchAppointments = async () => {
    try {
      setLoading(true);

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 600));

      // Usar dados mockados
      setAppointments(mockAppointments);
    } catch (error: any) {
      console.error('Error fetching appointments:', error);
      toast({
        title: "Erro ao carregar agendamentos",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addAppointment = async (appointmentData: Omit<Appointment, 'id' | 'created_at' | 'updated_at' | 'appointment_code' | 'patient' | 'doctor'>) => {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));

      // Generate appointment code
      const appointmentCode = `APT${Date.now()}`;

      const patient = mockPatients.find(p => p.id === appointmentData.patient_id);
      const doctor = mockStaff.find(s => s.id === appointmentData.doctor_id);

      const newAppointment: Appointment = {
        ...appointmentData,
        id: Date.now().toString(),
        appointment_code: appointmentCode,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        patient: patient ? {
          first_name: patient.first_name,
          last_name: patient.last_name,
          date_of_birth: patient.date_of_birth,
          phone: patient.phone
        } : undefined,
        doctor: doctor ? {
          first_name: doctor.first_name,
          last_name: doctor.last_name,
          specialization: doctor.specialization
        } : undefined
      };

      setAppointments(prev => [newAppointment, ...prev]);
      toast({
        title: "Sucesso",
        description: "Agendamento criado com sucesso!",
      });

      return newAppointment;
    } catch (error: any) {
      console.error('Error adding appointment:', error);
      toast({
        title: "Erro ao criar agendamento",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateAppointmentStatus = async (id: string, status: string) => {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedAppointments = appointments.map(a =>
        a.id === id ? { ...a, status, updated_at: new Date().toISOString() } : a
      );

      setAppointments(updatedAppointments);
      toast({
        title: "Sucesso",
        description: "Status do agendamento atualizado!",
      });

      return updatedAppointments.find(a => a.id === id)!;
    } catch (error: any) {
      console.error('Error updating appointment:', error);
      toast({
        title: "Erro ao atualizar agendamento",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return {
    appointments,
    loading,
    addAppointment,
    updateAppointmentStatus,
    refetch: fetchAppointments,
  };
}
