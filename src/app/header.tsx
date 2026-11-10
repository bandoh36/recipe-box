import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="site-title">
        レシピ箱
      </Link>
      <nav>
        <Link href="/">一覧</Link>
        <Link href="/recipes/new">登録</Link>
      </nav>
    </header>
  );
}
