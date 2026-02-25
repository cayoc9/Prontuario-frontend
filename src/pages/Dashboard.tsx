import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  UserPlus,
  Calendar,
  BedDouble,
  Stethoscope,
  TrendingUp,
  Activity,
  Clock,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { useDashboard } from "@/hooks/useDashboard";

/*
 ═══════════════════════════════════════════════════════════════════════════════
  PALETA STORGE - SISTEMA SEMÂNTICO DE CORES
 ═══════════════════════════════════════════════════════════════════════════════

  HIERARQUIA VISUAL (do mais alto para o mais baixo impacto):

  🔴 URGENTE/CRÍTICO (Emergência Visual)
     └─ #E4002B (vermelho intenso)
        • Badge ocupação > 90%
        • Tarefas "urgente"
        • Alertas críticos
        • USO: APENAS para emergências reais

  🌸 PRIMARY (Ações Principais / Marca)
     └─ #DF445F (rosa Storge)
        • Botões primários ("Novo Paciente", "Consulta")
        • Menu ativo (sidebar)
        • CTAs principais
        • Ícones de destaque

  🌷 SECONDARY (Informativo / Hover)
     └─ #F8BED6 (rosa médio)
        • Hover states
        • Badges neutros
        • Ações secundárias ("Agendar")

  🌼 BACKGROUND (Suporte Visual)
     ├─ #FAE0EE (rosa suave)
     │  • Backgrounds de cards
     │  • Estados ativos suaves
     │  • Badges "normal"
     │
     └─ #FCECF4 (rosa pastel)
        • Backgrounds alternativos
        • Hover states sutis
        • Ícones de suporte

  ⚪ NEUTROS (Base/Texto)
     └─ Cinza/Branco
        • Textos, borders
        • Backgrounds gerais
        • Para não saturar

 ═══════════════════════════════════════════════════════════════════════════════
  PRINCÍPIOS DE APLICAÇÃO
 ═══════════════════════════════════════════════════════════════════════════════

  1. Vermelho intenso (#E4002B) = emergência visual, usar com parcimônia
  2. Rosa primary (#DF445F) = ação principal e identidade da marca
  3. Rosa médio (#F8BED6) = informação e hover states
  4. Rosa suave (#FAE0EE/#FCECF4) = backgrounds e suporte visual
  5. Neutros = base para não saturar o layout

 ═══════════════════════════════════════════════════════════════════════════════
*/

export default function Dashboard() {
  const { stats, recentActivities, loading } = useDashboard();

  // Calculate occupancy percentage for conditional styling
  const occupancyPercentage =
    stats.totalBeds > 0
      ? Math.round((stats.occupiedBeds / stats.totalBeds) * 100)
      : 0;

  // Extract name from activity message and highlight it with burgundy
  const formatActivityMessage = (message: string) => {
    // Patterns for extracting names
    const patterns = [
      /para\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/, // "para João Silva"
      /([A-Z][a-z]+\s+[A-Z][a-z]+)\s+cadastrada/, // "Maria Santos cadastrada"
      /([A-Z][a-z]+\s+[A-Z][a-z]+)\s+atualizada/, // "Nome atualizado"
    ];

    for (const pattern of patterns) {
      const match = message.match(pattern);
      if (match && match[1]) {
        const name = match[1];
        return {
          parts: message.split(name),
          name,
        };
      }
    }

    return null; // No name found
  };

  const statsCards = [
    {
      title: "Pacientes Ativos",
      value: stats.activePatients.toString(),
      change: "+12%",
      changeType: "positive" as const,
      icon: Users,
      description: "Total de pacientes cadastrados",
    },
    {
      title: "Consultas Hoje",
      value: stats.todayAppointments.toString(),
      change: "+8%",
      changeType: "positive" as const,
      icon: Stethoscope,
      description: "Agendamentos para hoje",
    },
    {
      title: "Leitos Ocupados",
      value: `${stats.occupiedBeds}/${stats.totalBeds}`,
      change: `${occupancyPercentage}%`,
      changeType:
        occupancyPercentage > 90 ? ("critical" as const) : ("neutral" as const),
      icon: BedDouble,
      description: "Taxa de ocupação",
      occupancyPercentage, // Add for conditional styling
    },
    {
      title: "Fila de Espera",
      value: stats.waitingQueue.toString(),
      change: "-15%",
      changeType: "positive" as const,
      icon: Clock,
      description: "Pacientes aguardando",
    },
  ];

  const urgentTasks = [
    {
      id: 1,
      title: "Avaliação médica - Leito 8",
      priority: "urgente",
      deadline: "30 min",
    },
    {
      id: 2,
      title: "Resultado de exame - João Silva",
      priority: "importante",
      deadline: "2h",
    },
    {
      id: 3,
      title: "Renovar prescrição - Maria Santos",
      priority: "normal",
      deadline: "4h",
    },
  ];

  /*
  ═══════════════════════════════════════════════════════════════════════════════
    SISTEMA DE PRIORIDADES - 3 NÍVEIS GRADIENTES
   ═══════════════════════════════════════════════════════════════════════════════
    Aplica hierarquia visual através de gradiente da paleta Storge

    NÍVEL 1 - URGENTE (Emergência):
       • Cor: #E4002B (vermelho intenso)
       • Badge: bg vermelho + texto white
       • Borda: border-l-4 vermelho
       • Ícone: vermelho intenso

    NÍVEL 2 - IMPORTANTE (Ação Necessária):
       • Cor: #DF445F (rosa primary)
       • Badge: bg rosa primary + texto white
       • Borda: border-l-4 rosa primary
       • Ícone: rosa primary

    NÍVEL 3 - NORMAL (Rotina):
       • Cor: #FAE0EE (rosa suave)
       • Badge: bg rosa suave + texto rosa primary
       • Borda: border-l-4 rosa médio (#F8BED6)
       • Ícone: rosa primary
  */
  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case "urgente":
        // NÍVEL 1: Vermelho intenso - emergência visual
        return {
          badge: "bg-[#E4002B] text-white hover:bg-[#E4002B]/90",
          border: "border-l-4 border-[#E4002B]",
          icon: "text-[#E4002B]",
          label: "URGENTE",
        };
      case "importante":
        // NÍVEL 2: Rosa primary - ação importante
        return {
          badge: "bg-[#DF445F] text-white hover:bg-[#DF445F]/90",
          border: "border-l-4 border-[#DF445F]",
          icon: "text-[#DF445F]",
          label: "IMPORTANTE",
        };
      case "normal":
        // NÍVEL 3: Rosa suave - rotina
        return {
          badge: "bg-[#FAE0EE] text-[#DF445F] hover:bg-[#FAE0EE]/80",
          border: "border-l-4 border-[#F8BED6]",
          icon: "text-[#DF445F]",
          label: "NORMAL",
        };
      default:
        // Fallback: cinza neutro
        return {
          badge: "bg-gray-100 text-gray-600",
          border: "border-l-4 border-gray-300",
          icon: "text-gray-400",
          label: priority,
        };
    }
  };

  return (
    // Background geral: cinza clarinho para contraste com cards brancos
    <div className="space-y-6 p-6 bg-[#F9FAFB] min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          {/* TÍTULO PRINCIPAL: Bordô + Bold + 3xl */}
          <h1 className="text-3xl font-bold text-[#111827]">Dashboard</h1>
          {/* Subtítulo: Cinza neutro + normal + base */}
          <p className="text-gray-600 font-normal text-base">
            Bem-vindo ao Storge Care
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Hoje
          </Button>
          {/* PRIMARY: Botão CTA principal com rosa Storge */}
          <Button className="bg-[#DF445F] hover:bg-[#C9395A] text-white">
            <UserPlus className="h-4 w-4 mr-2" />
            Novo Paciente
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          /*
          ═══════════════════════════════════════════════════════════════════════════
            BADGES DE MÉTRICAS - Hierarquia Semântica
           ═══════════════════════════════════════════════════════════════════════════

           CRÍTICO (>90% ocupação):
              • bg-[#E4002B] + text-white
              • Vermelho intenso = emergência visual

           POSITIVO/NEUTRO:
              • bg-[#FCECF4] + text-[#8B142B]
              • Rosa pastel + bordô (mais sério que rosa primary)
              • Elegante sem saturar
          */
          const getBadgeColor = () => {
            if (stat.changeType === "critical") {
              // CRÍTICO: Vermelho intenso - emergência
              return "bg-[#E4002B] text-white";
            }
            if (
              stat.changeType === "positive" ||
              stat.changeType === "neutral"
            ) {
              // POSITIVO/NEUTRO: Rosa pastel + bordô
              return "bg-[#FCECF4] text-[#8B142B]";
            }
            return "bg-gray-100 text-gray-600";
          };

          return (
            // Card: white base com hover rosa suave
            <Card
              key={index}
              className="relative overflow-hidden border border-gray-200 bg-white hover:bg-[#FCECF4] transition-colors duration-200"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                {/* TÍTULO DE CARD: Bordô + semibold + lg */}
                <CardTitle className="text-lg font-semibold text-[#111827]">
                  {stat.title}
                </CardTitle>
                {/* ÍCONE: Fundo rosa claro + rosa primary */}
                <div className="p-3 bg-[#FCECF4] rounded-lg">
                  {/* Ícone: Rosa primary para contraste com bordô */}
                  <stat.icon className="h-5 w-5 text-[#DF445F]" />
                </div>
              </CardHeader>
              <CardContent>
                {/* VALOR/MÉTRICA: Cinza escuro + bold + 4xl */}
                <div className="text-4xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className={`text-xs ${getBadgeColor()}`}>
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {stat.change}
                  </Badge>
                  {/* LABEL SECUNDÁRIO: Cinza claro + normal + sm */}
                  <p className="text-sm font-normal text-gray-500">
                    {stat.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card className="border border-gray-200 bg-white">
          <CardHeader>
            {/* TÍTULO DE SEÇÃO: Bordô + semibold + xl */}
            <CardTitle className="flex items-center gap-2 text-xl font-semibold text-[#8B142B]">
              {/* Ícone: Rosa primary para contraste com bordô do título */}
              <Activity className="h-5 w-5 text-[#DF445F]" />
              Atividades Recentes
            </CardTitle>
            <CardDescription>Últimas movimentações do sistema</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => {
              const formatted = formatActivityMessage(activity.message);

              return (
                // Item: hover rosa suave (#FCECF4 - BACKGROUND pastel)
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-[#FCECF4] transition-colors duration-150 -mx-2"
                >
                  <div
                    className={`
                    p-1.5 rounded-full flex-shrink-0
                    ${
                      activity.status === "success"
                        ? "bg-[#FCECF4] text-[#DF445F]"
                        : activity.status === "warning"
                          ? "bg-yellow-100 text-yellow-600"
                          : activity.status === "error"
                            ? "bg-[#E4002B]/10 text-[#E4002B]"
                            : "bg-blue-100 text-blue-600"
                    }
                  `}
                  >
                    {activity.status === "success" ? (
                      <CheckCircle className="h-3 w-3" />
                    ) : activity.status === "error" ? (
                      <AlertCircle className="h-3 w-3" />
                    ) : (
                      <Activity className="h-3 w-3" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    {/* TEXTO: Nome destacado em bordô ou texto padrão */}
                    {formatted ? (
                      <p className="text-sm font-medium text-gray-900">
                        {formatted.parts[0]}
                        <span className="text-[#8B142B] font-semibold">
                          {formatted.name}
                        </span>
                        {formatted.parts[1] || ""}
                      </p>
                    ) : (
                      <p className="text-sm font-medium text-gray-900">
                        {activity.message}
                      </p>
                    )}
                    {/* TEMPO: Cinza claro + normal + sm */}
                    <p className="text-sm font-normal text-gray-500">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Urgent Tasks */}
        <Card className="border border-gray-200 bg-white">
          <CardHeader>
            {/* TÍTULO DE SEÇÃO: Bordô + semibold + xl */}
            <CardTitle className="flex items-center gap-2 text-xl font-semibold text-[#8B142B]">
              {/* Ícone: Vermelho intenso para indicar urgência */}
              <AlertCircle className="h-5 w-5 text-[#E4002B]" />
              Tarefas Urgentes
            </CardTitle>
            <CardDescription>
              Ações que precisam de atenção imediata
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {urgentTasks.map((task) => {
              const styles = getPriorityStyles(task.priority);
              return (
                // Task card: bg-white com borda lateral colorida (conforme prioridade)
                // Cards usam sistema de 3 níveis definido em getPriorityStyles()
                <div
                  key={task.id}
                  className={`flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors duration-150 ${styles.border}`}
                >
                  <div className="flex-1">
                    {/* TÍTULO DA TAREFA: Cinza escuro + medium */}
                    <p className="text-sm font-medium text-gray-900">
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={`text-xs ${styles.badge}`}>
                        {styles.label}
                      </Badge>
                      {/* PRAZO: Cinza claro + normal + sm */}
                      <span className="text-sm font-normal text-gray-500">
                        Prazo: {task.deadline}
                      </span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Ver
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border border-gray-200 bg-white">
        <CardHeader>
          {/* TÍTULO DE SEÇÃO: Bordô + semibold + xl */}
          <CardTitle className="text-xl font-semibold text-[#8B142B]">
            Ações Rápidas
          </CardTitle>
          <CardDescription>
            Acesso rápido às funcionalidades mais utilizadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* PRIMARY: Ação Principal - Rosa Storge */}
            <Button className="h-20 flex-col gap-2 bg-white border-2 border-[#E5E7EB] text-[#75575a] hover:bg-[#FAE0EE]">
              <UserPlus className="h-6 w-6" />
              <span className="text-sm font-medium">Novo Paciente</span>
            </Button>

            {/* OUTLINE BORDÔ: Ação Secundária - White + Borda Bordô */}
            <Button className="h-20 flex-col gap-2 bg-white border-2 border-[#E5E7EB] text-[#75575a] hover:bg-[#FAE0EE]">
              <Calendar className="h-6 w-6" />
              <span className="text-sm font-medium">Agendar</span>
            </Button>

            {/* PRIMARY: Ação Principal - Rosa Storge */}
            <Button className="h-20 flex-col gap-2 bg-white border-2 border-[#E5E7EB] text-[#75575a] hover:bg-[#FAE0EE]">
              <Stethoscope className="h-6 w-6" />
              <span className="text-sm font-medium">Consulta</span>
            </Button>

            {/* BORDÔ SÓLIDO: Ação Terciária - Bordô Escuro */}
            <Button className="h-20 flex-col gap-2 bg-white border-2 border-[#E5E7EB] text-[#75575a] hover:bg-[#FAE0EE]">
              <BedDouble className="h-6 w-6" />
              <span className="text-sm font-medium">Internação</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
