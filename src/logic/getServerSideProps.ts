import { config } from "@/config/config"
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getServerSideProps(url: string) {
  const cookieStore = await cookies(); 
  const token = cookieStore.get("jwt_token")?.value;
  try {
    const res = await fetch(`${config.apiUrl}/${url}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        Cookie: `jwt_token=${token}`,
      },
      credentials: "include"
    });
    console.log(`${config.apiUrl}/${url}`)
    if (res.status === 401) {
      console.log("Algo pasó")
      throw new Error('error')
    }
    if (res.status !== 200) {
      console.log("Algo pasó")
    }
    
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("Error al obtener la información");
    console.log(error);
    redirect('/login')
  }
}