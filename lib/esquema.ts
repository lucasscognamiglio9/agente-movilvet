import { createColorScheme, createLocalStorage } from "@ui-sdk/core"

export const esquema = createColorScheme({
  defaultValue: "dark",
  global: true,
  storage: createLocalStorage("agente-demo:esquema"),
})
