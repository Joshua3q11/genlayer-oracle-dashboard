'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

// SVG Icons
const NodeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="6" stroke="#4EF5A0" strokeWidth="1.5"/>
    <circle cx="8" cy="8" r="2" fill="#4EF5A0"/>
  </svg>
);

const WalletIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="16" height="12" rx="2" stroke="#4EF5A0" strokeWidth="1.5"/>
    <path d="M2 8h16" stroke="#4EF5A0" strokeWidth="1.5"/>
    <circle cx="14" cy="13" r="2" fill="#4EF5A0"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 10h8M14 8l2 2-2 2" stroke="#4EF5A0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 8l4 4 8-8" stroke="#4EF5A0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6l12 12" stroke="#4EF5A0" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const InterceptIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="#4EF5A0" strokeWidth="1.5"/>
    <path d="M7 12h10M12 7v10" stroke="#4EF5A0" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const TransformIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="8" width="6" height="6" stroke="#4EF5A0" strokeWidth="1.5"/>
    <path d="M10 11l4-4m0 8l-4-4" stroke="#4EF5A0" strokeWidth="1.5" strokeLinecap="round"/>
    <rect x="15" y="8" width="6" height="6" stroke="#4EF5A0" strokeWidth="1.5"/>
  </svg>
);

const OptimizeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12a9 9 0 1118 0 9 9 0 01-18 0z" stroke="#4EF5A0" strokeWidth="1.5"/>
    <path d="M12 7v5l3 2" stroke="#4EF5A0" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ParticleMesh = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden">
    <svg className="w-full h-full" viewBox="0 0 1000 1000">
      {/* Animated particle mesh background */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.circle
          key={i}
          cx={Math.random() * 1000}
          cy={Math.random() * 1000}
          r="2"
          fill="#4EF5A0"
          opacity="0.1"
          animate={{
            cx: [Math.random() * 1000, Math.random() * 1000, Math.random() * 1000],
            cy: [Math.random() * 1000, Math.random() * 1000, Math.random() * 1000],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
      {/* Grid lines */}
      {Array.from({ length: 10 }).map((_, i) => (
        <React.Fragment key={`grid-${i}`}>
          <line x1={i * 100} y1="0" x2={i * 100} y2="1000" stroke="#4EF5A0" strokeWidth="0.5" opacity="0.05"/>
          <line x1="0" y1={i * 100} x2="1000" y2={i * 100} stroke="#4EF5A0" strokeWidth="0.5" opacity="0.05"/>
        </React.Fragment>
      ))}
    </svg>
  </div>
);

// Wallet Modal Component
const WalletModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const wallets = [
    'MetaMask',
    'OKX Wallet',
    'Bitget Wallet',
    'Trust Wallet',
    'WalletConnect',
    'Phantom',
    'Solflare',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-black/80 backdrop-blur-xl border border-green-400/30 rounded-2xl p-8 max-w-md w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-green-400 hover:text-green-300 transition-colors"
            >
              <CloseIcon />
            </button>

            <h3 className="text-lg font-bold text-white mb-6 tracking-tight">Connect Wallet</h3>

            <div className="space-y-3">
              {wallets.map((wallet) => (
                <motion.button
                  key={wallet}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-4 rounded-lg border border-green-400/20 bg-green-400/5 hover:bg-green-400/10 hover:border-green-400/40 transition-all group"
                >
                  <WalletIcon />
                  <span className="text-sm font-semibold text-white group-hover:text-green-400 transition-colors tracking-wide">{wallet}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Consensus Visualizer Component
const ConsensusVisualizer = () => {
  const [consensusState, setConsensusState] = useState(0);
  const states = [
    'Fetching web data...',
    'Leader proposing output...',
    'Validators comparing results...',
    'Majority reached: transaction confirmed ✓',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setConsensusState((prev) => (prev + 1) % states.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const validators = [
    { name: 'Validator 1', model: 'GPT-4', angle: 0 },
    { name: 'Validator 2', model: 'LLaMA', angle: 72 },
    { name: 'Validator 3', model: 'Mistral', angle: 144 },
    { name: 'Validator 4', model: 'Claude', angle: 216 },
    { name: 'Validator 5', model: 'Gemini', angle: 288 },
  ];

  const radius = 120;
  const centerX = 200;
  const centerY = 160;

  return (
    <div className="w-full">
      <svg width="100%" height="360" viewBox="0 0 400 320" className="mx-auto">
        {/* Animated connecting lines */}
        {validators.map((validator, i) => {
          const angle1 = (validators[i].angle * Math.PI) / 180;
          const angle2 = (validators[(i + 1) % validators.length].angle * Math.PI) / 180;

          const x1 = centerX + radius * Math.cos(angle1);
          const y1 = centerY + radius * Math.sin(angle1);
          const x2 = centerX + radius * Math.cos(angle2);
          const y2 = centerY + radius * Math.sin(angle2);

          return (
            <motion.line
              key={`line-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#4EF5A0"
              strokeWidth="2"
              opacity="0.3"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          );
        })}

        {/* Center leader node */}
        <motion.circle
          cx={centerX}
          cy={centerY}
          r="20"
          fill="#4EF5A0"
          opacity="0.2"
          animate={{ r: [20, 28, 20] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <circle cx={centerX} cy={centerY} r="15" fill="none" stroke="#4EF5A0" strokeWidth="2"/>
        <circle cx={centerX} cy={centerY} r="6" fill="#4EF5A0"/>
        <text x={centerX} y={centerY + 35} textAnchor="middle" fill="#4EF5A0" fontSize="12" fontWeight="600" letterSpacing="1">
          Leader
        </text>

        {/* Validator nodes */}
        {validators.map((validator, i) => {
          const angle = (validator.angle * Math.PI) / 180;
          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);

          return (
            <g key={validator.name}>
              <motion.circle
                cx={x}
                cy={y}
                r="16"
                fill="#4EF5A0"
                opacity="0.15"
                animate={{ r: [16, 20, 16] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              />
              <circle cx={x} cy={y} r="12" fill="none" stroke="#4EF5A0" strokeWidth="2"/>
              <circle cx={x} cy={y} r="5" fill="#4EF5A0"/>
              <text x={x} y={y + 30} textAnchor="middle" fill="#4EF5A0" fontSize="10" fontWeight="600" letterSpacing="0.5">
                {validator.name}
              </text>
              <text x={x} y={y + 45} textAnchor="middle" fill="#4EF5A0" fontSize="8" opacity="0.7" fontWeight="500" letterSpacing="0.3">
                {validator.model}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Status indicator */}
      <motion.div
        key={consensusState}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="mt-8 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-400/10 border border-green-400/30">
          <motion.div
            className="w-2 h-2 rounded-full bg-green-400"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-xs font-semibold text-green-400 tracking-wide">{states[consensusState]}</span>
        </div>
      </motion.div>
    </div>
  );
};

// Oracle Feed Card Component
const OracleFeedCard = ({
  title,
  value,
  sources,
  status,
  consensus,
}: {
  title: string;
  value: string;
  sources: string[];
  status: 'Verified ✓' | 'Verifying...' | 'Pending';
  consensus: number;
}) => {
  const isVerified = status === 'Verified ✓';

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className="group relative p-6 rounded-xl bg-gradient-to-br from-green-400/5 to-transparent border border-green-400/30 hover:border-green-400/50 backdrop-blur-xl transition-all cursor-pointer overflow-hidden"
    >
      {/* Glowing border on hover */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-green-400/20 to-transparent blur-xl"/>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white mb-1 tracking-tight uppercase">{title}</h3>
            <p className="text-2xl font-bold text-green-400">{value}</p>
          </div>
          <motion.div
            className="w-3 h-3 rounded-full bg-green-400"
            animate={!isVerified ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>

        <div className="space-y-3 pt-4 border-t border-green-400/10">
          <div>
            <p className="text-xs text-gray-400 mb-1 font-semibold uppercase tracking-wide">Sources</p>
            <p className="text-xs text-gray-400 font-normal">{Array.isArray(sources) ? sources.join(', ') : sources}</p>
          </div>

          <div>
            <p className="text-xs text-gray-400 mb-1 font-semibold uppercase tracking-wide">Validator Consensus</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 rounded-full bg-green-400/20 overflow-hidden">
                <motion.div
                  className="h-full bg-green-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${consensus}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </div>
              <span className="text-xs font-semibold text-green-400 tracking-wide">{consensus}%</span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <div className={`w-2 h-2 rounded-full ${isVerified ? 'bg-green-400' : 'bg-yellow-400'}`}/>
            <span className={`text-xs font-semibold tracking-wide ${isVerified ? 'text-green-400' : 'text-yellow-300'}`}>
              {status}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Main Dashboard Component
export default function GenLayerDashboard() {
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    queryType: 'Price Feed',
    query: '',
    url: '',
    threshold: 4,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const consensusRef = React.useRef<HTMLDivElement>(null);
  const submitQueryRef = React.useRef<HTMLDivElement>(null);

  const handleSubmitQuery = () => {
    if (formData.query.trim()) {
      setIsSubmitting(true);
      setTimeout(() => setIsSubmitting(false), 3000);
    }
  };

  const scrollToConsensus = () => {
    consensusRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSubmitQuery = () => {
    submitQueryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`${inter.className} relative min-h-screen bg-black text-white overflow-hidden`}>
      {/* Particle mesh background */}
      <ParticleMesh />

      {/* Fixed Navigation */}
      <motion.nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl border-b border-green-400/20 bg-black/40">
        <div className="w-full px-6 py-4 flex items-center justify-between">
          {/* Left Section: Logo */}
          <div className="flex-shrink-0">
            <motion.a
              href="https://genlayer.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-shrink-0"
              >
                {/* Left triangle */}
                <path
                  d="M2 26L12 6L10 16L2 26Z"
                  fill="#4EF5A0"
                />
                {/* Right triangle */}
                <path
                  d="M30 26L20 6L22 16L30 26Z"
                  fill="#4EF5A0"
                />
                {/* Center triangle */}
                <path
                  d="M16 10L10 22H22L16 10Z"
                  fill="#4EF5A0"
                />
              </svg>
              <span className="text-sm font-bold text-white tracking-wide">GenLayer</span>
            </motion.a>
          </div>

          {/* Center Section: Title */}
          <div className="flex-1 flex justify-center">
            <h1 className="text-sm font-semibold text-gray-400 tracking-wide">Intelligent Oracle Dashboard</h1>
          </div>

          {/* Right Section: Author link and wallet button */}
          <div className="flex-shrink-0 flex items-center gap-6">
            <motion.a
              href="https://x.com/Jcryptdefi"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="text-green-400 hover:text-green-300 transition-colors font-semibold text-xs tracking-wide whitespace-nowrap"
            >
              Built by Jcryptdefi
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setWalletModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-green-400/20 border border-green-400 text-green-400 hover:bg-green-400/30 transition-all font-semibold text-xs tracking-wide whitespace-nowrap"
            >
              Connect Wallet
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <WalletModal isOpen={walletModalOpen} onClose={() => setWalletModalOpen(false)} />

      {/* Main Content */}
      <div className="relative z-10 pt-24 pb-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-2 tracking-tight">
              Real World Data.
              <br />
              <span className="text-green-400">Verified On-Chain.</span>
            </h2>

            <p className="text-base text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed font-normal">
              GenLayer Intelligent Contracts fetch live web data and reach AI consensus trustlessly - no oracles, no middlemen.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-400 bg-green-400/10"
              >
                <span className="text-xs font-semibold text-green-400 tracking-wider">DEMO: Testnet Bradbury</span>
              </motion.div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToSubmitQuery}
                className="px-8 py-3 rounded-lg bg-green-400 text-black font-semibold text-sm tracking-wide hover:bg-green-300 transition-all flex items-center gap-2"
              >
                Submit a Query
                <ArrowIcon />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToConsensus}
                className="px-8 py-3 rounded-lg border border-green-400 text-green-400 font-semibold text-sm tracking-wide hover:bg-green-400/10 transition-all"
              >
                View Live Consensus
              </motion.button>
            </div>
          </motion.div>
        </section>

        {/* Live Consensus Visualizer */}
        <section ref={consensusRef} className="max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-center mb-12 text-white tracking-tight">Optimistic Democracy: Live Consensus Flow</h3>
            <ConsensusVisualizer />
          </motion.div>
        </section>

        {/* Active Oracle Feeds */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-12 text-white tracking-tight">Active Intelligent Oracles</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <OracleFeedCard
                title="BTC/USD Price"
                value="$45,230.50"
                sources="Bloomberg, CoinMarketCap, Kraken"
                status="Verified ✓"
                consensus={100}
              />
              <OracleFeedCard
                title="ETH/USD Price"
                value="$2,850.75"
                sources="CoinGecko, Uniswap, Binance"
                status="Verifying..."
                consensus={80}
              />
              <OracleFeedCard
                title="EPL Match Result"
                value="Arsenal 2 - 1 Chelsea"
                sources="BBC Sport, ESPN, Sky Sports"
                status="Verified ✓"
                consensus={100}
              />
              <OracleFeedCard
                title="Breaking News Verifier"
                value="3 sources cross-referenced"
                sources="Reuters, AP, BBC News"
                status="Pending"
                consensus={60}
              />
            </div>
          </motion.div>
        </section>

        {/* Submit Query Section */}
        <section ref={submitQueryRef} className="max-w-3xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-white tracking-tight">Submit an Intelligent Query</h3>

            <div className="p-8 rounded-xl bg-gradient-to-br from-green-400/5 to-transparent border border-green-400/30 backdrop-blur-xl space-y-6">
              {/* Query Type Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2 tracking-wide uppercase">Query Type</label>
                <motion.select
                  whileHover={{ scale: 1.01 }}
                  value={formData.queryType}
                  onChange={(e) => setFormData({ ...formData, queryType: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black/50 border border-green-400/30 text-white hover:border-green-400/50 focus:border-green-400 focus:outline-none transition-all"
                >
                  <option>Price Feed</option>
                  <option>Sports Result</option>
                  <option>News Verification</option>
                  <option>Custom</option>
                </motion.select>
              </div>

              {/* Query Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2 tracking-wide uppercase">Query</label>
                <textarea
                  value={formData.query}
                  onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                  placeholder="What do you want the contract to verify?"
                  className="w-full px-4 py-3 rounded-lg bg-black/50 border border-green-400/30 text-white placeholder-gray-500 hover:border-green-400/50 focus:border-green-400 focus:outline-none transition-all resize-none h-24"
                />
              </div>

              {/* Data Source URL */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2 tracking-wide uppercase">Data Source URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://example.com"
                  className="w-full px-4 py-3 rounded-lg bg-black/50 border border-green-400/30 text-white placeholder-gray-500 hover:border-green-400/50 focus:border-green-400 focus:outline-none transition-all"
                />
              </div>

              {/* Consensus Threshold Slider */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-4 tracking-wide uppercase">
                  Consensus Threshold: {formData.threshold}/5 Validators
                </label>
                <input
                  type="range"
                  min="3"
                  max="5"
                  value={formData.threshold}
                  onChange={(e) => setFormData({ ...formData, threshold: parseInt(e.target.value) })}
                  className="w-full h-2 rounded-lg bg-green-400/20 appearance-none cursor-pointer accent-green-400"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmitQuery}
                disabled={isSubmitting || !formData.query.trim()}
                className="w-full px-6 py-3 rounded-lg bg-green-400 text-black font-semibold text-sm tracking-wide hover:bg-green-300 disabled:opacity-50 transition-all"
              >
                {isSubmitting ? 'Processing Query...' : 'Submit Query'}
              </motion.button>

              {/* Processing State */}
              {isSubmitting && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 rounded-lg bg-green-400/10 border border-green-400/30"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <motion.div
                        className="w-2 h-2 rounded-full bg-green-400"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      <span className="text-sm text-green-300">Validators processing query...</span>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="h-1 bg-green-400/30 rounded-full overflow-hidden"
                          initial={{ opacity: 0.3 }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.15,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </section>

        {/* Greyboxing Explainer */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-center mb-12 text-white tracking-tight">Validator Greyboxing</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <InterceptIcon />,
                  title: 'Intercept',
                  description: 'Validators intercept live web data in real-time without modification or third-party interference.',
                },
                {
                  icon: <TransformIcon />,
                  title: 'Transform',
                  description: 'Each validator independently processes and reasons about the data using different AI models.',
                },
                {
                  icon: <OptimizeIcon />,
                  title: 'Optimize',
                  description: 'Consensus mechanism selects the truthful result with zero-knowledge proof verification.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -8 }}
                  className="group p-8 rounded-xl bg-gradient-to-br from-green-400/5 to-transparent border border-green-400/30 hover:border-green-400/50 backdrop-blur-xl transition-all cursor-pointer"
                >
                  <motion.div
                    className="text-green-400 mb-4"
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.icon}
                  </motion.div>
                  <h4 className="text-lg font-bold text-white mb-2 tracking-tight">{item.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-normal">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* How It Works */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-center mb-12 text-white tracking-tight">How It Works</h3>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
              {[
                'Query submitted',
                'Contract fetches live web data',
                '5 validators reason independently',
                'Consensus reached — result enforced on-chain',
              ].map((step, i) => (
                <React.Fragment key={i}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex-1 p-6 rounded-lg bg-gradient-to-br from-green-400/10 to-transparent border border-green-400/30 text-center"
                  >
                    <div className="text-2xl font-bold text-green-400 mb-2">{i + 1}</div>
                    <p className="text-sm font-semibold text-white tracking-wide">{step}</p>
                  </motion.div>

                  {i < 3 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                      className="hidden md:flex text-green-400"
                    >
                      <ArrowIcon />
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="border-t border-green-400/20 mt-20 py-12 backdrop-blur-xl bg-black/40">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <motion.a
              href="https://genlayer.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="text-green-400 hover:text-green-300 transition-colors cursor-pointer text-xs font-semibold tracking-wide"
            >
              Powered by GenLayer Intelligent Contracts
            </motion.a>

            <motion.a
              href="https://x.com/Jcryptdefi"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="text-green-400 hover:text-green-300 transition-colors cursor-pointer text-xs font-semibold tracking-wide"
            >
              Built by Jcryptdefi
            </motion.a>

            <span className="text-gray-400 text-xs font-semibold tracking-wide">Running on Testnet Bradbury</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
