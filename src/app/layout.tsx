import "./styles.css";

export const metadata = {
  title: "Verificador de Código",
  description: "Formulario simple con CSS puro",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
