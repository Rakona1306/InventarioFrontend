import { config } from "@/config/config"
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { toast } from "sonner";

export async function getServerSideProps(url: string) {
  const cookieStore = await cookies(); 
  const token = cookieStore.get("jwt_token")?.value;
  try {
    const res = await fetch(`${config.apiUrl}/${url}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        Cookie: `jwt_token=${token}`,
      },
    });
    
    if (res.status === 401) {
      console.log("Algo pasó")
      toast.error('No está autorizado para estar aquí')
      redirect('/login')
    }
    if (res.status !== 200) {
      console.log("Algo pasó")
    }
    
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("Error al obtener los roles");
    console.log(error);
    toast.error('Quiero saber el error')
  }
}