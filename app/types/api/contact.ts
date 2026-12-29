/// Lo que la landing manda al escribir por el formulario de contacto.
export interface ContactMessageInput {
  name: string
  email: string
  message: string
  /** Trampa para robots: una persona nunca lo ve ni lo llena. */
  website: string
}
