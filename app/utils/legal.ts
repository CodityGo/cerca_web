export interface LegalPart {
  isHeading: boolean
  text: string
}

/// El documento se escribe como texto plano en el back office: una línea en blanco
/// separa párrafos y `## ` marca un subtítulo. Nunca se interpreta como HTML.
export const parseLegalBody = (body: string): LegalPart[] =>
  body
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => ({
      isHeading: part.startsWith('## '),
      text: part.replace(/^## /, ''),
    }))
