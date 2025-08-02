import { Redirect } from "expo-router"

export default function Index() {
  // Redireciona o usuário, que está em "/" para "/home"
  return <Redirect href={'/home'}/>
}
