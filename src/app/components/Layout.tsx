"use client";
import Footer from "./Footer"
import TopNavBar from "./TopNavBar";
interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showIntro?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, title = "Razack Cybersec" }) => {
  return (
    <div >   
      <TopNavBar />   
      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 flex flex-col">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;