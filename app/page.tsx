import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Get started by editing&nbsp;
          <code className="font-mono font-bold">app/page.tsx</code>
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            By{' '}
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className="dark:invert"
              width={100}
              height={24}
              priority
            />
          </a>
        </div>
      </div>

      <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px] z-[-1]">
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert"
          src="/next.svg"
          alt="Next.js Logo"
          width={180}
          height={37}
          priority
        />
      </div>

      <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-4 lg:text-left">
        <a
          href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Docs{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Find in-depth information about Next.js features and API.
          </p>
        </a>

        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Learn{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Learn about Next.js in an interactive course with&nbsp;quizzes!
          </p>
        </a>

        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Templates{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Explore the Next.js 13 playground.
          </p>
        </a>

        <a
          href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Deploy{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Instantly deploy your Next.js site to a shareable URL with Vercel.
          </p>
        </a>
      </div>
    </main>
  );
}
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TradeHub Africa</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <style>
    body { font-family: system-ui; }
    .price { animation: pulse 2s infinite; }
  </style>
</head>
<body class="bg-zinc-950 text-white min-h-screen p-4">
  <div class="max-w-xl mx-auto">
    <h1 class="text-4xl font-bold text-center py-8 text-emerald-400">TradeHub Africa</h1>

    <div class="bg-zinc-900 rounded-3xl p-6 mb-8">
      <div class="flex justify-between items-center">
        <div>
          <p class="text-emerald-400">Solde Démo</p>
          <p class="text-5xl font-bold" id="balance">12480</p>
        </div>
        <i class="fas fa-wallet text-4xl text-emerald-400"></i>
      </div>
    </div>

    <div class="flex gap-2 mb-6 overflow-x-auto">
      <button onclick="switchTab(0)" class="tab-btn active px-6 py-3 rounded-2xl bg-emerald-600">Marché</button>
      <button onclick="switchTab(1)" class="tab-btn px-6 py-3 rounded-2xl bg-zinc-800">Trader</button>
      <button onclick="switchTab(2)" class="tab-btn px-6 py-3 rounded-2xl bg-zinc-800">Apprendre</button>
    </div>

    <div id="market" class="tab-content">
      <div onclick="selectAsset(0)" class="asset bg-zinc-900 p-6 rounded-3xl mb-4 cursor-pointer">
        <div class="flex justify-between">
          <div class="text-2xl">BTC/USDT</div>
          <div class="text-emerald-400" id="btc-change">+1.45%</div>
        </div>
        <div class="text-4xl font-bold mt-2" id="btc-price">68245</div>
      </div>
      <!-- Autres actifs similaires -->
    </div>

    <div id="trade" class="tab-content hidden">
      <div class="bg-zinc-900 p-8 rounded-3xl">
        <h2 id="trade-symbol" class="text-3xl font-bold">BTC/USDT</h2>
        <p id="trade-price" class="text-6xl font-bold my-6">68245</p>
        <div class="grid grid-cols-2 gap-4">
          <button onclick="trade('buy')" class="py-8 bg-emerald-600 rounded-3xl text-2xl">ACHETER</button>
          <button onclick="trade('sell')" class="py-8 bg-red-600 rounded-3xl text-2xl">VENDRE</button>
        </div>
      </div>
    </div>

    <div id="learn" class="tab-content hidden text-center py-20">
      <h3 class="text-3xl font-bold mb-6">Mode Apprentissage</h3>
      <p class="text-zinc-400">Utilise le compte démo pour pratiquer le trading sans risque.</p>
    </div>
  </div>

  <script>
    let balance = 12480;
    let currentAsset = 0;

    const assets = [
      { symbol: "BTC/USDT", price: 68245, change: 1.45 },
      { symbol: "ETH/USDT", price: 3452, change: -0.8 },
      { symbol: "EUR/USD", price: 1.085, change: 0.35 }
    ];

    function updatePrices() {
      assets.forEach((asset, i) => {
        asset.price = Math.round(asset.price * (1 + (Math.random() - 0.5) * 0.003));
        asset.change = parseFloat((Math.random() * 5 - 2.5).toFixed(2));
      });
      document.getElementById('btc-price').textContent = assets[0].price;
      document.getElementById('btc-change').textContent = (assets[0].change > 0 ? '+' : '') + assets[0].change + '%';
    }

    function switchTab(n) {
      document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
      document.getElementById(['market','trade','learn'][n]).classList.remove('hidden');
      
      document.querySelectorAll('.tab-btn').forEach((btn, i) => {
        btn.classList.toggle('bg-emerald-600', i === n);
        btn.classList.toggle('bg-zinc-800', i !== n);
      });
    }

    function selectAsset(i) {
      currentAsset = i;
      document.getElementById('trade-symbol').textContent = assets[i].symbol;
      document.getElementById('trade-price').textContent = assets[i].price;
      switchTab(1);
    }

    function trade(type) {
      const amount = 1000;
      if (type === 'buy') balance -= amount;
      else balance += amount;
      document.getElementById('balance').textContent = Math.max(500, balance);
      alert(`✅ ${type.toUpperCase()} exécuté