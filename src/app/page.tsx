import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">TG</span>
              </div>
              <h1 className="text-2xl font-bold text-white">ToneGrid</h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-slate-300 hover:text-white transition-colors">ホーム</a>
              <a href="#products" className="text-slate-300 hover:text-white transition-colors">プロダクト</a>
              <a href="#about" className="text-slate-300 hover:text-white transition-colors">About</a>
              <a href="#contact" className="text-slate-300 hover:text-white transition-colors">お問い合わせ</a>
            </div>
            <button className="md:hidden text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 px-6">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Music Apps &
              <span className="text-blue-500 block">
                Creative Tools
              </span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              ToneGridは、ミュージシャンの創作活動を支援する<br />
              革新的なアプリケーションやツールを開発しています
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300">
                アプリを見る
              </button>
              <button className="px-8 py-4 border-2 border-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 transition-all duration-300">
                お問い合わせ
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pro Metronome Section */}
      <section id="products" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Pro Metronome</h2>
            <p className="text-xl text-slate-400">Apple Watch専用の次世代メトロノーム</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Product Info */}
              <div className="space-y-8">
                <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white">視覚的フィードバック</h3>
                  </div>
                  <p className="text-slate-400">Apple Watchの光を活用した直感的なリズム表示</p>
                </div>

                <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 11l4-4 4 4m-4-4v8" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white">Haptic Engine</h3>
                  </div>
                  <p className="text-slate-400">精密な触覚フィードバックでリズムを体感</p>
                </div>

                <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white">プロフェッショナル機能</h3>
                  </div>
                  <p className="text-slate-400">複雑なリズムパターンやテンポ変化に対応</p>
                </div>
              </div>

              {/* Apple Watch Mockup */}
              <div className="relative">
                <div className="w-full max-w-sm mx-auto">
                  <div className="relative bg-slate-800 rounded-[3rem] p-4 shadow-2xl border border-slate-700">
                    <div className="bg-black rounded-[2.5rem] p-8 relative overflow-hidden">
                      <div className="relative text-center">
                        <div className="text-slate-400 text-sm mb-2">Pro Metronome</div>
                        <div className="text-4xl font-bold text-white mb-4">120</div>
                        <div className="text-blue-400 text-sm mb-6">BPM</div>
                        <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto flex items-center justify-center">
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Coming Soon Banner */}
            <div className="mt-16 text-center">
              <div className="inline-flex items-center space-x-4 px-8 py-4 bg-slate-800 rounded-full border border-slate-700">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-lg font-semibold text-white">2024年後半リリース予定</span>
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              </div>
              <p className="text-slate-500 mt-4">Apple Watch Series 4以降対応</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">About ToneGrid</h2>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              ToneGridは、10年間のミュージシャン経験を持つエンジニアが立ち上げた<br />
              革新的な音楽テクノロジーブランドです。<br />
              <span className="text-blue-400">音楽の現場で培った実体験</span>と<span className="text-slate-300">最先端のエンジニアリング</span>を融合し、<br />
              本当にミュージシャンが求める製品を開発しています。
            </p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-16">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">ミュージシャンファースト</h3>
                    <p className="text-slate-400">10年間の演奏・制作経験から生まれる、現場のリアルなニーズへの深い理解</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">エンジニアリング精神</h3>
                    <p className="text-slate-400">最新技術を駆使し、従来の音楽ツールの限界を超える革新的な解決策を提供</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">独自の視点</h3>
                    <p className="text-slate-400">技術者でありながらアーティストでもある、二つの視点を持つ唯一無二のアプローチ</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700">
                  <div className="text-3xl font-bold text-blue-500 mb-2">10年</div>
                  <p className="text-slate-400">ミュージシャン経験</p>
                </div>
                <div className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700">
                  <div className="text-3xl font-bold text-slate-300 mb-2">5年+</div>
                  <p className="text-slate-400">エンジニア経験</p>
                </div>
                <div className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700">
                  <div className="text-3xl font-bold text-blue-500 mb-2">Pro</div>
                  <p className="text-slate-400">Apple Watch<br />メトロノーム</p>
                </div>
                <div className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700">
                  <div className="text-3xl font-bold text-slate-300 mb-2">100%</div>
                  <p className="text-slate-400">ミュージシャン<br />視点</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-800 bg-slate-900/30">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">TG</span>
              </div>
              <h1 className="text-xl font-bold text-white">ToneGrid</h1>
            </div>
            <div className="flex space-x-6 mb-4 md:mb-0">
              <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">プライバシーポリシー</Link>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">利用規約</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">お問い合わせ</a>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors border border-slate-700">
                <span className="text-white text-sm">X</span>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors border border-slate-700">
                <span className="text-white text-sm">Li</span>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors border border-slate-700">
                <span className="text-white text-sm">Ig</span>
              </a>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center">
            <p className="text-slate-500">&copy; 2024 ToneGrid. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
