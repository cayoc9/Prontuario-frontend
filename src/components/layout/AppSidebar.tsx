import { NavLink, useLocation } from "react-router-dom";
import {
  Users,
  Calendar,
  FileText,
  Pill,
  Stethoscope,
  BedDouble,
  BarChart3,
  CreditCard,
  UserPlus,
  TestTube,
  Building,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import storgeCareLogo from "@/assets/storgeCare.svg";

const navigationItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: BarChart3,
    group: "Principal",
  },
  {
    title: "Pacientes",
    url: "/patients",
    icon: Users,
    group: "Atendimento",
  },
  {
    title: "Agendamentos",
    url: "/appointments",
    icon: Calendar,
    group: "Atendimento",
  },
  {
    title: "Prontuários",
    url: "/medical-records",
    icon: FileText,
    group: "Atendimento",
  },
  {
    title: "Consultas",
    url: "/consultations",
    icon: Stethoscope,
    group: "Atendimento",
  },
  {
    title: "Gestão Hospitalar",
    url: "/hospital",
    icon: Building,
    group: "Hospitalização",
  },
  {
    title: "Internação",
    url: "/admissions",
    icon: BedDouble,
    group: "Hospitalização",
  },
  {
    title: "Laboratório",
    url: "/laboratory",
    icon: TestTube,
    group: "Exames",
  },
  {
    title: "Farmácia",
    url: "/pharmacy",
    icon: Pill,
    group: "Medicamentos",
  },
  {
    title: "Faturamento",
    url: "/billing",
    icon: CreditCard,
    group: "Financeiro",
  },
  {
    title: "Relatórios",
    url: "/reports",
    icon: BarChart3,
    group: "Gestão",
  },
  {
    title: "Equipe",
    url: "/staff",
    icon: Users,
    group: "Gestão",
  },
  {
    title: "Usuários",
    url: "/users",
    icon: UserPlus,
    group: "Gestão",
  },
];

const groupedItems = navigationItems.reduce(
  (acc, item) => {
    if (!acc[item.group]) {
      acc[item.group] = [];
    }
    acc[item.group].push(item);
    return acc;
  },
  {} as Record<string, typeof navigationItems>,
);

export function AppSidebar() {
  const isMobile = useIsMobile();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <Sidebar className="w-64" collapsible={isMobile ? "offcanvas" : "none"}>
      <SidebarContent>
        {/* Logo/Brand */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-center">
            <img
              src={storgeCareLogo}
              alt="Storge Care"
              className="h-8 w-auto"
            />
          </div>
        </div>

        {/* Navigation Groups */}
        {Object.entries(groupedItems).map(([groupName, items]) => (
          <SidebarGroup key={groupName} className="mt-6 mb-2">
            {/* HEADER DO MENU: Bordô + bold + xs + uppercase + tracking */}
            <SidebarGroupLabel className="text-[#8B142B] font-bold text-xs uppercase tracking-wide">
              {groupName}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item.url)}
                      tooltip={item.title}
                      className={
                        isActive(item.url)
                          ? "bg-[#FAE0EE] border-l-4 border-[#8B142B] text-[#8B142B] font-semibold hover:bg-gray-50 hover:text-gray-900"
                          : "text-gray-600 font-medium hover:bg-gray-50 hover:text-gray-900"
                      }
                    >
                      <NavLink
                        to={item.url}
                        className="flex items-center gap-3"
                      >
                        {/* Ícone: cinza padrão ou rosa primary se ativo */}
                        <item.icon
                          className={`h-5 w-5 flex-shrink-0 ${isActive(item.url) ? "text-[#000]" : "text-gray-400"}`}
                        />
                        <span>{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        {/* Quick Action */}
        <div className="p-4 mt-auto">
          <div className="bg-[#DF445F] p-4 rounded-lg text-white">
            <UserPlus className="h-6 w-6 mb-2" />
            {/* Título: branco + semibold */}
            <h3 className="font-semibold text-sm text-white">Novo Paciente</h3>
            <p className="text-xs opacity-90 mb-3">Cadastrar rapidamente</p>
            <button className="w-full bg-white/20 hover:bg-white/30 rounded-md py-2 px-3 text-xs font-medium transition-colors">
              Cadastrar
            </button>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
