import { Header } from "../../components/estructura/Header";
import { AdminProvider } from "../../context/AdminContext";
import { ModalRender } from "./dashboard/@components/ModalRender";
import { SectionsRender } from "../../components/estructura/HeaderRender";
import { Me } from "@/interfaces/MyInfoInterface";
import { ReactNode } from "react";
import { redirect } from "next/navigation"
import { getServerSideProps } from "@/logic/getServerSideProps";
import Footer from "../../components/estructura/Footer";
import { Inter } from "next/font/google";

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
})

export default async function AdminLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  try {
    const me: Me = await getServerSideProps(`me`)
    console.log(me)
    return (
      <div className={`${inter.className} antialiased`}>
        <AdminProvider>
          <Header me={me} />
          <section className="w-full relative flex justify-between h-[calc(100dvh-80px)] print:h-auto">
            <SectionsRender me={me} />
            <div className="w-full flex-1 lg:p-8 overflow-y-auto bg-gray-100 print:overflow-visible print:bg-white print:p-0">
              {children}
              <Footer />
            </div>
          </section>
          <ModalRender />

        </AdminProvider>
      </div>
    );
  } catch (error) {

    console.error('Error fetching /me:', error);
    // Maneja el error aquí, por ejemplo, mostrando un mensaje de error al usuario
    redirect('/login')
    return <div>Error loading data.</div>;
  }
}
