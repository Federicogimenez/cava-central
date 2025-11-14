import { Metadata } from "next"

import LoginTemplate from "@modules/account/templates/login-template"

export const metadata: Metadata = {
  title: "Inicio de Sesion",
  description: "Inicia sesion en tu cuenta de Cava Central",
}

export default function Login() {
  return <LoginTemplate />
}
