import { Redirect } from "expo-router";

export default function Index() {
  // Al abrir la app, redirige automáticamente a la pantalla de solicitar código
  return <Redirect href="/recovery/request-code" />;
}
