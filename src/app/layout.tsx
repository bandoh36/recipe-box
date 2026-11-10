import "./globals.css";
import { Header } from "./header";

export const metadata = {
  title: "レシピ箱",
  description: "散らばったレシピを1か所に集約する",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
