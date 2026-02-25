import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { mockDashboardStats, mockRecentActivities, type DashboardStats, type RecentActivity } from '@/lib/mockData';

export function useDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 0,
    activePatients: 0,
    todayAppointments: 0,
    occupiedBeds: 0,
    totalBeds: 0,
    waitingQueue: 0,
  });
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 800));

      // Usar dados mockados
      setStats(mockDashboardStats);
      setRecentActivities(mockRecentActivities);

    } catch (error: any) {
      console.error('Error fetching dashboard data:', error);
      toast({
        title: "Erro ao carregar dados do dashboard",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return {
    stats,
    recentActivities,
    loading,
    refetch: fetchDashboardData,
  };
}
