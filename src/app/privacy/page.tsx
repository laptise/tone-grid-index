import Link from "next/link";

export const metadata = {
  title: "プライバシーポリシー | ToneGrid",
  description: "ToneGridのプライバシーポリシーです。個人情報の取り扱いについて説明しています。",
};

export default function Privacy() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">TG</span>
              </div>
              <h1 className="text-2xl font-bold text-white">ToneGrid</h1>
            </Link>
            <Link href="/" className="text-slate-300 hover:text-white transition-colors">
              ← ホームに戻る
            </Link>
          </div>
        </nav>
      </header>

      {/* Privacy Policy Content */}
      <div className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">プライバシーポリシー</h1>
          
          <div className="prose prose-invert prose-slate max-w-none">
            <div className="text-slate-400 mb-8">
              <p>最終更新日：2024年10月4日</p>
            </div>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">1. はじめに</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                ToneGrid（以下、「当ブランド」）は、ユーザーの皆様のプライバシーを重視し、個人情報の適切な保護に努めています。
                本プライバシーポリシーは、当ブランドが提供するサービス（ウェブサイト、アプリケーション等）における個人情報の取り扱いについて説明します。
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">2. 個人情報の収集について</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                当ブランドは、以下の方法で個人情報を収集する場合があります：
              </p>
              <ul className="text-slate-300 space-y-2 mb-4 ml-6 list-disc">
                <li>お問い合わせフォームからの送信</li>
                <li>メールマガジンの購読申込み</li>
                <li>アプリケーションのご利用時（将来的に）</li>
                <li>ウェブサイトのアクセス情報（Cookie等）</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">3. 収集する個人情報の種類</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                当ブランドが収集する可能性のある個人情報は以下の通りです：
              </p>
              <ul className="text-slate-300 space-y-2 mb-4 ml-6 list-disc">
                <li>お名前、メールアドレス</li>
                <li>お問い合わせ内容</li>
                <li>IPアドレス、アクセス情報</li>
                <li>アプリ使用データ（Pro Metronome等、将来的に）</li>
                <li>デバイス情報（Apple Watch等、将来的に）</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">4. 個人情報の利用目的</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                収集した個人情報は、以下の目的で利用いたします：
              </p>
              <ul className="text-slate-300 space-y-2 mb-4 ml-6 list-disc">
                <li>お問い合わせへの対応</li>
                <li>サービス・製品に関する情報提供</li>
                <li>アプリケーションの機能向上・改善</li>
                <li>統計情報の作成（個人を特定できない形で）</li>
                <li>法的義務の遵守</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">5. 個人情報の第三者提供</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                当ブランドは、以下の場合を除き、ユーザーの同意なく個人情報を第三者に提供することはありません：
              </p>
              <ul className="text-slate-300 space-y-2 mb-4 ml-6 list-disc">
                <li>法令に基づく場合</li>
                <li>人の生命、身体または財産の保護のために必要がある場合</li>
                <li>公衆衛生の向上または児童の健全な育成の推進のため特に必要がある場合</li>
                <li>国の機関等が法令の定める事務を遂行することに対して協力する必要がある場合</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">6. Cookieについて</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                当ウェブサイトでは、ユーザー体験の向上のためにCookieを使用する場合があります。
                Cookieは、ウェブサイトがユーザーのコンピューターに保存する小さなテキストファイルです。
                ブラウザの設定でCookieを無効にすることができますが、一部機能が制限される場合があります。
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">7. Apple Watch アプリについて（将来的に）</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                当ブランドが将来提供予定のApple Watch用アプリ「Pro Metronome」では、以下の情報を収集する可能性があります：
              </p>
              <ul className="text-slate-300 space-y-2 mb-4 ml-6 list-disc">
                <li>アプリの使用統計情報</li>
                <li>パフォーマンス改善のためのデータ</li>
                <li>クラッシュレポート</li>
              </ul>
              <p className="text-slate-300 leading-relaxed mb-4">
                これらの情報は、アプリの品質向上とユーザー体験の改善のためにのみ使用され、個人を特定する情報は含まれません。
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">8. 個人情報の開示・訂正・削除</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                ユーザーは、当ブランドが保有する自身の個人情報について、開示、訂正、削除を求めることができます。
                ご希望の場合は、下記のお問い合わせ先までご連絡ください。
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">9. セキュリティ</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                当ブランドは、個人情報の漏洩、滅失または毀損の防止その他の個人情報の安全管理のため、
                適切な技術的・組織的安全管理措置を講じます。
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">10. プライバシーポリシーの改訂</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                当ブランドは、法令の変更やサービス内容の変更等に伴い、本プライバシーポリシーを改訂する場合があります。
                重要な変更については、ウェブサイト上で事前に告知いたします。
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4">11. お問い合わせ</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                本プライバシーポリシーに関するお問い合わせは、以下までご連絡ください：
              </p>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <p className="text-slate-300">
                  <strong>ToneGrid</strong><br />
                  Email: privacy@tonegrid.com<br />
                  （現在準備中のため、実際のお問い合わせは今しばらくお待ちください）
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-800 bg-slate-900/30">
        <div className="container mx-auto text-center">
          <p className="text-slate-500">&copy; 2024 ToneGrid. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
