import { AppSidebar } from "@/components/ui/app-sidebar";
import Header from "@/components/ui/header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";



const MainLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <Header />
                {children}
            </SidebarInset>
        </SidebarProvider>
    );
};

export default MainLayout;