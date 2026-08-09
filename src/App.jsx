import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Lock,
  Sliders,
  TrendingUp,
  Building2,
  CreditCard,
  Zap,
} from "lucide-react";

const INITIAL_TRANSACTIONS = [
  {
    id: "TXN-9081",
    timestamp: "10:42:15",
    cardId: "•••• 4921",
    amount: "$1,250.00",
    locationRisk: "High",
    energyScore: "0.94",
    status: "Fraud Detected",
    isFraud: true,
  },
  {
    id: "TXN-9080",
    timestamp: "10:42:12",
    cardId: "•••• 8812",
    amount: "$42.50",
    locationRisk: "Low",
    energyScore: "0.02",
    status: "Approved",
    isFraud: false,
  },
  {
    id: "TXN-9079",
    timestamp: "10:42:08",
    cardId: "•••• 1043",
    amount: "$12.99",
    locationRisk: "Low",
    energyScore: "0.01",
    status: "Approved",
    isFraud: false,
  },
  {
    id: "TXN-9078",
    timestamp: "10:42:01",
    cardId: "•••• 3391",
    amount: "$3,400.00",
    locationRisk: "Medium",
    energyScore: "0.88",
    status: "Fraud Detected",
    isFraud: true,
  },
  {
    id: "TXN-9077",
    timestamp: "10:41:55",
    cardId: "•••• 7720",
    amount: "$150.00",
    locationRisk: "Low",
    energyScore: "0.05",
    status: "Approved",
    isFraud: false,
  },
];

function App() {
  const [imbalanceRatio, setImbalanceRatio] = useState(99.9);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [isSimulating, setIsSimulating] = useState(true);

  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeString = now.toTimeString().split(" ")[0];

      const isFraud =
        Math.random() > imbalanceRatio / 100;

      const newTxn = {
        id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: timeString,
        cardId: `•••• ${Math.floor(1000 + Math.random() * 9000)}`,
        amount: `$${(
          Math.random() * (isFraud ? 2000 : 200) +
          5
        ).toFixed(2)}`,
        locationRisk: isFraud
          ? Math.random() > 0.5
            ? "High"
            : "Medium"
          : "Low",
        energyScore: isFraud
          ? (0.8 + Math.random() * 0.19).toFixed(2)
          : (Math.random() * 0.1).toFixed(2),
        status: isFraud ? "Fraud Detected" : "Approved",
        isFraud,
      };

      setTransactions((prev) => [
        newTxn,
        ...prev.slice(0, 4),
      ]);
    }, 2500);

    return () => clearInterval(interval);
  }, [isSimulating, imbalanceRatio]);

  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0D1117] text-slate-100">

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0D1117]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-400/10 rounded-xl border border-cyan-400/30 text-cyan-400">
              <Cpu className="w-6 h-6" />
            </div>

            <span className="font-bold text-lg tracking-wider">
              QUANTUM<span className="text-cyan-400">GUARD</span>
            </span>

            <span className="hidden sm:block text-xs px-2 py-1 rounded bg-slate-800 text-slate-400">
              UC-016
            </span>
          </div>

          <div className="hidden md:flex gap-8 text-sm text-slate-400">
            <button onClick={() => scrollToSection("problem")}>
              The Problem
            </button>

            <button onClick={() => scrollToSection("simulator")}>
              Live Simulator
            </button>

            <button onClick={() => scrollToSection("impact")}>
              Impact
            </button>

            <button onClick={() => scrollToSection("architecture")}>
              Architecture
            </button>
          </div>

          <button
            onClick={() => scrollToSection("simulator")}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-black font-semibold text-sm"
          >
            Launch Simulator
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 text-xs mb-8">
          <Zap className="w-4 h-4" />
          NQCC Benchmarked Quantum AI Algorithm
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-5xl mx-auto">
          Next-Generation Credit Card Fraud Detection Powered by{" "}
          <span className="text-cyan-400">
            Quantum AI
          </span>
        </h1>

        <p className="mt-6 text-lg text-slate-400 max-w-3xl mx-auto">
          Eliminate false positives and catch undetected fraud
          using Quantum Energy-Based Models designed for
          extreme data imbalance.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

          <button
            onClick={() => scrollToSection("simulator")}
            className="px-8 py-4 rounded-xl bg-cyan-400 text-black font-bold flex items-center justify-center gap-2"
          >
            Launch Live Simulator
            <ArrowRight className="w-5 h-5" />
          </button>

          <button className="px-8 py-4 rounded-xl border border-slate-700 bg-slate-900 text-slate-300">
            Request Enterprise Demo
          </button>

        </div>

        {/* Metrics */}
        <div className="mt-20 grid md:grid-cols-3 gap-6 text-left">

          <MetricCard
            title="NQCC Trial Benchmark"
            value="Near-0%"
            description="False negatives demonstrated on highly skewed datasets."
            icon={<TrendingUp />}
          />

          <MetricCard
            title="Class Handling"
            value="99.9%"
            description="Simulated data imbalance resilience."
            icon={<Layers />}
          />

          <MetricCard
            title="Precision Vector"
            value="Real-Time"
            description="Quantum energy-based pattern separation."
            icon={<Activity />}
          />

        </div>
      </section>

      {/* Problem */}
      <section
        id="problem"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800"
      >
        <div className="text-center max-w-3xl mx-auto mb-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            Addressing The Imbalance Problem
          </h2>

          <p className="mt-4 text-slate-400">
            Fraud detection systems must identify rare fraudulent
            transactions among a much larger number of legitimate
            transactions.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <InfoCard
            danger
            icon={<AlertTriangle />}
            title="Classical ML Limitations"
            items={[
              "Severe overfitting on highly skewed datasets.",
              "High false-positive rates can affect legitimate customers.",
              "Rigid decision boundaries can struggle with complex fraud patterns.",
            ]}
          />

          <InfoCard
            icon={<Cpu />}
            title="Quantum AI / ML Advantage"
            items={[
              "Quantum energy-based models can represent transaction states.",
              "Rare patterns can be treated as high-energy anomalies.",
              "Designed to analyze complex correlations in transaction data.",
            ]}
          />

        </div>
      </section>

      {/* Simulator */}
      <section
        id="simulator"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800"
      >

        <div className="flex flex-col md:flex-row justify-between gap-6 mb-10">

          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-sm font-semibold">
              <Activity className="w-4 h-4" />
              LIVE DEMONSTRATION
            </div>

            <h2 className="text-3xl font-bold mt-2">
              Interactive Quantum Simulator
            </h2>
          </div>

          <div className="flex items-center gap-4 bg-slate-900 p-3 rounded-xl border border-slate-800">

            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`px-3 py-2 rounded-lg text-xs font-bold ${
                isSimulating
                  ? "bg-red-500/20 text-red-400"
                  : "bg-emerald-500/20 text-emerald-400"
              }`}
            >
              {isSimulating
                ? "Pause Stream"
                : "Resume Stream"}
            </button>

            <span className="text-xs text-slate-400">
              {isSimulating
                ? "Streaming Simulated Engine"
                : "Engine Paused"}
            </span>

          </div>
        </div>

        {/* Controls */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 mb-8">

          <div className="flex flex-col md:flex-row justify-between gap-8">

            <div className="w-full md:w-1/2">

              <div className="flex justify-between mb-3">

                <label className="flex items-center gap-2 text-sm font-semibold">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Simulated Data Imbalance Ratio
                </label>

                <span className="text-sm font-mono text-cyan-400">
                  {imbalanceRatio}% Legitimate
                </span>

              </div>

              <input
                type="range"
                min="90"
                max="99.9"
                step="0.1"
                value={imbalanceRatio}
                onChange={(e) =>
                  setImbalanceRatio(
                    parseFloat(e.target.value)
                  )
                }
                className="w-full accent-cyan-400"
              />

              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>90%</span>
                <span>99.9%</span>
              </div>

            </div>

            <div className="flex gap-8">

              <div>
                <div className="text-xs text-slate-500">
                  Model Engine
                </div>
                <div className="font-bold">
                  QEBM-v2
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500">
                  Latency Target
                </div>
                <div className="font-bold text-emerald-400">
                  &lt; 12ms
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Transaction table */}
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800 overflow-hidden">

          <div className="p-4 border-b border-slate-800 flex justify-between">

            <h3 className="font-semibold flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              Real-Time Quantum Energy Scoring Feed
            </h3>

            <span className="text-xs text-slate-500">
              Auto-updating
            </span>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-sm">

              <thead className="bg-slate-950 text-slate-400 text-xs">
                <tr>
                  <th className="p-4 text-left">Transaction</th>
                  <th className="p-4 text-left">Time</th>
                  <th className="p-4 text-left">Card</th>
                  <th className="p-4 text-left">Amount</th>
                  <th className="p-4 text-left">Risk</th>
                  <th className="p-4 text-left">Energy</th>
                  <th className="p-4 text-left">Decision</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">

                {transactions.map((txn) => (

                  <tr
                    key={txn.id}
                    className="hover:bg-slate-800/50"
                  >

                    <td className="p-4 font-semibold">
                      {txn.id}
                    </td>

                    <td className="p-4 text-slate-400">
                      {txn.timestamp}
                    </td>

                    <td className="p-4 text-slate-300">
                      {txn.cardId}
                    </td>

                    <td className="p-4 font-medium">
                      {txn.amount}
                    </td>

                    <td className="p-4">

                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          txn.locationRisk === "High"
                            ? "bg-red-500/20 text-red-400"
                            : txn.locationRisk === "Medium"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {txn.locationRisk}
                      </span>

                    </td>

                    <td className="p-4">

                      <div className="flex items-center gap-2">

                        <div className="w-20 bg-slate-800 rounded-full h-2">

                          <div
                            className={`h-2 rounded-full ${
                              txn.isFraud
                                ? "bg-red-500"
                                : "bg-cyan-400"
                            }`}
                            style={{
                              width: `${
                                parseFloat(
                                  txn.energyScore
                                ) * 100
                              }%`,
                            }}
                          />

                        </div>

                        <span
                          className={
                            txn.isFraud
                              ? "text-red-400"
                              : "text-cyan-400"
                          }
                        >
                          {txn.energyScore}
                        </span>

                      </div>

                    </td>

                    <td className="p-4">

                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                          txn.isFraud
                            ? "bg-red-500/20 text-red-400"
                            : "bg-emerald-500/20 text-emerald-400"
                        }`}
                      >

                        {txn.isFraud ? (
                          <AlertTriangle className="w-3 h-3" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" />
                        )}

                        {txn.status}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        </div>
      </section>

      {/* Impact */}
      <section
        id="impact"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800"
      >

        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            Business Impact
          </h2>

          <p className="text-slate-400 mt-4">
            A simulated view of how intelligent fraud detection
            can support financial institutions.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <ImpactCard
            icon={<CreditCard />}
            title="Fewer False Alarms"
            text="Reduce unnecessary transaction blocks and improve customer experience."
          />

          <ImpactCard
            icon={<Building2 />}
            title="Financial Protection"
            text="Identify suspicious transaction patterns earlier."
          />

          <ImpactCard
            icon={<Lock />}
            title="Stronger Security"
            text="Use anomaly detection to identify unusual transaction behavior."
          />

        </div>

      </section>

      {/* Architecture */}
      <section
        id="architecture"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800"
      >

        <div className="text-center">

          <h2 className="text-3xl md:text-4xl font-bold">
            QuantumGuard Architecture
          </h2>

          <p className="mt-4 text-slate-400">
            Transaction → Feature Processing → Quantum Energy Model → Risk Decision
          </p>

        </div>

        <div className="mt-12 grid md:grid-cols-4 gap-4">

          {[
            ["01", "Transaction Data"],
            ["02", "Feature Processing"],
            ["03", "Quantum Energy Model"],
            ["04", "Fraud Decision"],
          ].map(([number, title]) => (

            <div
              key={number}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center"
            >

              <div className="text-cyan-400 font-mono text-sm">
                {number}
              </div>

              <h3 className="font-bold mt-3">
                {title}
              </h3>

            </div>

          ))}

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        QUANTUMGUARD • Interactive Demonstration
      </footer>

    </div>
  );
}

function MetricCard({ title, value, description, icon }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
      <div className="text-cyan-400 mb-4">{icon}</div>
      <div className="text-xs text-slate-500 uppercase">
        {title}
      </div>
      <div className="mt-2 text-4xl font-extrabold">
        {value}
      </div>
      <p className="mt-2 text-sm text-slate-400">
        {description}
      </p>
    </div>
  );
}

function InfoCard({ title, items, icon, danger }) {
  return (
    <div
      className={`p-8 rounded-2xl border ${
        danger
          ? "border-red-900/50 bg-red-950/10"
          : "border-cyan-400/30 bg-cyan-400/5"
      }`}
    >
      <div
        className={`mb-5 ${
          danger ? "text-red-400" : "text-cyan-400"
        }`}
      >
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-5">
        {title}
      </h3>

      <ul className="space-y-4 text-sm text-slate-300">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="text-cyan-400">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ImpactCard({ icon, title, text }) {
  return (
    <div className="p-7 rounded-2xl bg-slate-900 border border-slate-800">
      <div className="text-cyan-400 mb-5">{icon}</div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-3 text-sm text-slate-400">
        {text}
      </p>
    </div>
  );
}

export default App;