import { Sidebar } from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";

export default function Layout() {
  return (
    <div
      className="flex min-h-screen w-full text-gray-100"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1590080872831-d0a91c8b05d8?auto=format&fit=crop&w=1470&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Sidebar />

      {/* Make this a flex column to handle content + footer */}
      <div className="flex flex-col flex-1">
        <main className="flex-1 overflow-auto">
          <div className="bg-black/60 min-h-screen">
            <div className="container mx-auto p-8">
              {/* Content wrapper */}
              <div className="space-y-6">
                <Outlet />
              </div>
            </div>
          </div>
        </main>

        {/* Footer at the bottom */}
        <Footer />
      </div>
    </div>
  );
}
