'use client';

import React, { useEffect, useState } from 'react';
import { create } from 'zustand';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import {
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Lock,
  Loader2,
  Check,
  Wallet,
  Star,
  Clock,
  Gift,
  Percent,
  MessageCircle,
  HelpCircle,
  Truck,
  QrCode,
  Copy,
  CheckCircle2,
  Gem,
  Flame,
  CreditCard,
} from 'lucide-react';

// ==========================================
// 1. CONFIG & DATA (40 PRODUTOS ÚNICOS)
// ==========================================
const PIX_KEY = 'c963006c-0daf-4c2b-8f29-5ee59e724462';
const SUPPORT_LINK = 'https://wa.me/5547991697944';

const getImg = (id: string) =>
  `https://images.weserv.nl/?url=images.unsplash.com/${id}&w=500&h=500&fit=cover&q=85`;

const PRODUCTS = [
  {
    id: '1',
    name: 'Ovo Dreams Mil-Folhas 400g',
    price: 99.9,
    brand: 'Cacau Show',
    cat: 'Ovos',
    img: getImg('photo-1544967082-d9d25d867d66'),
  },
  {
    id: '2',
    name: 'Ovo LaCreme Mezzo 360g',
    price: 84.9,
    brand: 'Cacau Show',
    cat: 'Ovos',
    img: getImg('photo-1545048702-79362596cdc9'),
  },
  {
    id: '3',
    name: 'Trufa Tradicional 30g',
    price: 4.5,
    brand: 'Cacau Show',
    cat: 'Trufas',
    img: getImg('photo-1548907040-4baa42d10919'),
  },
  {
    id: '4',
    name: 'Caixa Gourmet Presente',
    price: 65.0,
    brand: 'Cacau Show',
    cat: 'Caixas',
    img: getImg('photo-1549007994-cb92caebd54b'),
  },
  {
    id: '5',
    name: 'Ovo Alpino Black 350g',
    price: 78.0,
    brand: 'Nestlé',
    cat: 'Ovos',
    img: getImg('photo-1623156346149-d5be8b298183'),
  },
  {
    id: '6',
    name: 'Caixa Especialidades 250g',
    price: 16.5,
    brand: 'Nestlé',
    cat: 'Caixas',
    img: getImg('photo-1606312619070-d48b4c652a52'),
  },
  {
    id: '7',
    name: 'Ferrero Rocher T24 Dourado',
    price: 89.9,
    brand: 'Ferrero',
    cat: 'Premium',
    img: getImg('photo-1548907040-4baa42d10919'),
  },
  {
    id: '8',
    name: 'Ovo Ferrero Dourado 225g',
    price: 110.0,
    brand: 'Ferrero',
    cat: 'Ovos',
    img: getImg('photo-1544967082-d9d25d867d66'),
  },
  {
    id: '9',
    name: 'Ovo Diamante Negro 300g',
    price: 79.5,
    brand: 'Lacta',
    cat: 'Ovos',
    img: getImg('photo-1558599062-80c4b4383a54'),
  },
  {
    id: '10',
    name: 'Ovo Oreo Cremoso 257g',
    price: 62.0,
    brand: 'Lacta',
    cat: 'Ovos',
    img: getImg('photo-1541783245831-57d6fb8177d7'),
  },
  {
    id: '11',
    name: 'Ovo Baton ao Leite',
    price: 42.0,
    brand: 'Garoto',
    cat: 'Infantil',
    img: getImg('photo-1511381939415-e44015466834'),
  },
  {
    id: '12',
    name: 'Caixa Amarela 250g',
    price: 14.8,
    brand: 'Garoto',
    cat: 'Caixas',
    img: getImg('photo-1606312619070-d48b4c652a52'),
  },
  {
    id: '13',
    name: 'Ovo Trufado Pistache G',
    price: 145.0,
    brand: 'Elite',
    cat: 'Luxury',
    img: getImg('photo-1516733968668-dbdce39c46ef'),
  },
  {
    id: '14',
    name: 'Cesta Páscoa Família',
    price: 320.0,
    brand: 'Elite',
    cat: 'Cestas',
    img: getImg('photo-1549007994-cb92caebd54b'),
  },
  {
    id: '15',
    name: 'Ovo Ruby Special Edition',
    price: 159.0,
    brand: 'Elite',
    cat: 'Luxury',
    img: getImg('photo-1516733968668-dbdce39c46ef'),
  },
  {
    id: '16',
    name: 'Tablete Dark 80% Cacau',
    price: 18.0,
    brand: 'Elite',
    cat: 'Saudável',
    img: getImg('photo-1623156346149-d5be8b298183'),
  },
  {
    id: '17',
    name: 'Ovo KitKat White 330g',
    price: 69.9,
    brand: 'Nestlé',
    cat: 'Ovos',
    img: getImg('photo-1516733968668-dbdce39c46ef'),
  },
  {
    id: '18',
    name: 'Trufa Belga Caramelo',
    price: 9.5,
    brand: 'Elite',
    cat: 'Trufas',
    img: getImg('photo-1548907040-4baa42d10919'),
  },
  {
    id: '19',
    name: 'Ovo Bis Extra 240g',
    price: 58.0,
    brand: 'Lacta',
    cat: 'Ovos',
    img: getImg('photo-1623156346149-d5be8b298183'),
  },
  {
    id: '20',
    name: 'Ovo Talento Castanhas',
    price: 68.0,
    brand: 'Garoto',
    cat: 'Ovos',
    img: getImg('photo-1544967082-d9d25d867d66'),
  },
  {
    id: '21',
    name: 'Barra Laka com Oreo',
    price: 8.5,
    brand: 'Lacta',
    cat: 'Barras',
    img: getImg('photo-1582176604447-aa5144675a69'),
  },
  {
    id: '22',
    name: 'Coelho Galak 150g',
    price: 25.0,
    brand: 'Nestlé',
    cat: 'Páscoa',
    img: getImg('photo-1559311648-d46f4d8593d8'),
  },
  {
    id: '23',
    name: 'Lata Coração Ferrero',
    price: 65.0,
    brand: 'Ferrero',
    cat: 'Presentes',
    img: getImg('photo-1549007994-cb92caebd54b'),
  },
  {
    id: '24',
    name: 'Trufa Bendito Cacao 70%',
    price: 5.5,
    brand: 'Cacau Show',
    cat: 'Trufas',
    img: getImg('photo-1623156346149-d5be8b298183'),
  },
  {
    id: '25',
    name: 'Ovo de Colher Paçoca',
    price: 115.0,
    brand: 'Elite',
    cat: 'Gourmet',
    img: getImg('photo-1545048702-79362596cdc9'),
  },
  {
    id: '26',
    name: 'Bombom Trufado Morango',
    price: 5.0,
    brand: 'Elite',
    cat: 'Avulso',
    img: getImg('photo-1548907040-4baa42d10919'),
  },
  {
    id: '27',
    name: 'Ovo Maltine 300g',
    price: 78.0,
    brand: 'Elite',
    cat: 'Ovos',
    img: getImg('photo-1516733968668-dbdce39c46ef'),
  },
  {
    id: '28',
    name: 'Cesta Romântica Luxo',
    price: 215.0,
    brand: 'Elite',
    cat: 'Cestas',
    img: getImg('photo-1549007994-cb92caebd54b'),
  },
  {
    id: '29',
    name: 'Barra Meio Amargo 90g',
    price: 8.9,
    brand: 'Nestlé',
    cat: 'Barras',
    img: getImg('photo-1623156346149-d5be8b298183'),
  },
  {
    id: '30',
    name: 'Ovo Branco Macadâmia',
    price: 95.0,
    brand: 'Lacta',
    cat: 'Premium',
    img: getImg('photo-1544967082-d9d25d867d66'),
  },
  {
    id: '31',
    name: 'Kinder Ovo Natoons G',
    price: 79.9,
    brand: 'Ferrero',
    cat: 'Infantil',
    img: getImg('photo-1511381939415-e44015466834'),
  },
  {
    id: '32',
    name: 'Nutella 350g Clássica',
    price: 22.0,
    brand: 'Ferrero',
    cat: 'Cremes',
    img: getImg('photo-1549007994-cb92caebd54b'),
  },
  {
    id: '33',
    name: 'Trufa de Maracujá 30g',
    price: 4.5,
    brand: 'Cacau Show',
    cat: 'Trufas',
    img: getImg('photo-1548907040-4baa42d10919'),
  },
  {
    id: '34',
    name: 'Tablete LaCreme 100g',
    price: 15.9,
    brand: 'Cacau Show',
    cat: 'Barras',
    img: getImg('photo-1582176604447-aa5144675a69'),
  },
  {
    id: '35',
    name: 'Kit Degustação Trufas',
    price: 45.0,
    brand: 'Cacau Show',
    cat: 'Kits',
    img: getImg('photo-1548907040-4baa42d10919'),
  },
  {
    id: '36',
    name: 'Ovo de Colher Pistache',
    price: 135.0,
    brand: 'Elite',
    cat: 'Luxury',
    img: getImg('photo-1516733968668-dbdce39c46ef'),
  },
  {
    id: '37',
    name: 'Trufa de Avelã 30g',
    price: 4.5,
    brand: 'Cacau Show',
    cat: 'Trufas',
    img: getImg('photo-1548907040-4baa42d10919'),
  },
  {
    id: '38',
    name: 'Ovo Crocante 200g',
    price: 49.0,
    brand: 'Garoto',
    cat: 'Ovos',
    img: getImg('photo-1544967082-d9d25d867d66'),
  },
  {
    id: '39',
    name: 'Tablete Branco 90g',
    price: 10.0,
    brand: 'Nestlé',
    cat: 'Barras',
    img: getImg('photo-1582176604447-aa5144675a69'),
  },
  {
    id: '40',
    name: 'Caixa Bombom Cherry',
    price: 42.0,
    brand: 'Ferrero',
    cat: 'Presentes',
    img: getImg('photo-1549007994-cb92caebd54b'),
  },
];

// ==========================================
// 2. STATE (ZUSTAND)
// ==========================================
type ViewState = 'store' | 'cart' | 'checkout' | 'payment' | 'success';
type PayMethod = 'card' | 'pix';

interface StoreState {
  view: ViewState;
  items: any[];
  method: PayMethod;
  setView: (v: ViewState) => void;
  setMethod: (m: PayMethod) => void;
  addToCart: (p: any) => void;
  removeFromCart: (idx: number) => void;
  resetAll: () => void;
  getTotal: () => number;
}

const useStore = create<StoreState>((set, get) => ({
  view: 'store',
  items: [],
  method: 'card',
  setView: (view) => set({ view }),
  setMethod: (method) => set({ method }),
  addToCart: (p) => set((s) => ({ items: [...s.items, p] })),
  removeFromCart: (idx) =>
    set((s) => ({ items: s.items.filter((_, i) => i !== idx) })),
  resetAll: () => set({ items: [], view: 'store', method: 'card' }),
  getTotal: () => get().items.reduce((t, i) => t + i.price, 0),
}));

// ==========================================
// 3. UI COMPONENTS
// ==========================================

function Logo() {
  return (
    <div className="flex items-center gap-2 group cursor-pointer">
      <div className="bg-amber-500 p-2 rounded-xl shadow-lg">
        <Gem size={24} className="text-black" />
      </div>
      <h1 className="text-2xl font-black tracking-tighter uppercase italic text-white">
        Choco<span className="text-amber-500">Elite</span>
      </h1>
    </div>
  );
}

function StoreView() {
  const { addToCart } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <div className="space-y-16 pb-20">
      <section className="bg-stone-900 border border-amber-500/10 rounded-[3.5rem] p-12 text-left relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 text-amber-500 mb-6 bg-amber-500/5 w-fit px-5 py-2 rounded-full border border-amber-500/10 text-[10px] font-black uppercase tracking-[0.2em]">
            <Clock size={16} className="animate-pulse" /> Páscoa Imperial 2026
          </div>
          <h2 className="text-6xl font-black text-white leading-tight mb-6 tracking-tighter uppercase italic">
            O Império do <br />
            <span className="text-amber-500">Chocolate</span>
          </h2>
          <p className="text-stone-400 text-lg mb-10 max-w-md font-medium">
            Logística blindada e curadoria das marcas mais prestigiadas do
            mundo.
          </p>
        </div>
        <div className="absolute top-[-10%] right-[-5%] w-[450px] h-[450px] bg-amber-500/5 blur-[120px] rounded-full" />
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.map((p) => (
          <div
            key={p.id}
            className="group bg-stone-900/50 border border-stone-800 rounded-[3rem] p-5 hover:border-amber-500/40 transition-all shadow-xl backdrop-blur-sm"
          >
            <div className="h-64 rounded-[2.5rem] overflow-hidden relative mb-6 bg-stone-800">
              <img
                src={p.img}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt={p.name}
              />
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[9px] text-amber-500 font-black uppercase tracking-widest border border-amber-500/20">
                {p.brand}
              </div>
            </div>
            <div className="px-2 text-left space-y-4">
              <h3 className="text-white font-bold text-lg line-clamp-1 uppercase tracking-tight italic leading-none">
                {p.name}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-white font-mono tracking-tighter">
                  R$ {p.price.toFixed(2)}
                </span>
                <button
                  onClick={() => addToCart(p)}
                  className="p-4 bg-white text-black rounded-2xl hover:bg-amber-500 transition-all shadow-xl"
                >
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="max-w-4xl mx-auto space-y-8 text-left">
        <h2 className="text-3xl font-black text-white border-l-4 border-amber-500 pl-6 uppercase tracking-tighter italic">
          Suporte & FAQ
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              q: 'Qual o prazo?',
              a: 'Região de Penha/SC em até 4 horas via logística térmica.',
            },
            {
              q: 'É original?',
              a: 'Sim, somos revendedores oficiais. Produtos com lacre e nota fiscal.',
            },
            {
              q: 'Formas de pagamento?',
              a: 'Cartão em 12x ou PIX com confirmação automática.',
            },
            {
              q: 'Como rastrear?',
              a: 'Você receberá o link de rastreio em tempo real via WhatsApp e e-mail.',
            },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-stone-900 border border-stone-800 p-8 rounded-[2rem] hover:border-amber-500/30 transition-all"
            >
              <h4 className="text-amber-500 font-black text-sm uppercase mb-3">
                {f.q}
              </h4>
              <p className="text-stone-500 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <a
        href={SUPPORT_LINK}
        target="_blank"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-5 rounded-full shadow-3xl hover:scale-110 transition-all z-50"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

function CartView() {
  const { items, removeFromCart, getTotal, setView } = useStore();
  if (!items.length)
    return (
      <div className="py-40 text-center">
        <ShoppingBag className="mx-auto text-stone-800 mb-6" size={64} />
        <h2 className="text-white text-2xl font-black italic uppercase tracking-tighter">
          Cesta Vazia
        </h2>
        <button
          onClick={() => setView('store')}
          className="text-amber-500 mt-4 font-black uppercase text-xs tracking-[0.3em]"
        >
          Catálogo ChocoElite
        </button>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 text-white text-left">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-stone-900 border border-stone-800 rounded-[3.5rem] p-10 shadow-3xl">
          <h2 className="text-2xl font-black mb-10 border-b border-stone-800 pb-6 uppercase italic tracking-tighter">
            Resumo
          </h2>
          {items.map((i, idx) => (
            <div
              key={idx}
              className="flex items-center gap-6 py-6 border-b border-stone-800/40 last:border-0"
            >
              <img
                src={i.img}
                className="w-24 h-24 rounded-[2rem] object-cover border border-stone-800 shadow-xl"
              />
              <div className="flex-1">
                <p className="text-[10px] text-amber-500 font-black uppercase tracking-widest mb-1">
                  {i.brand}
                </p>
                <h4 className="font-bold text-lg text-white uppercase italic">
                  {i.name}
                </h4>
              </div>
              <span className="font-black font-mono text-xl">
                R$ {i.price.toFixed(2)}
              </span>
              <button
                onClick={() => removeFromCart(idx)}
                className="p-3 text-stone-600 hover:text-red-500 transition-colors font-black text-2xl"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#1c1917] border border-stone-800 rounded-[3.5rem] p-10 shadow-3xl h-fit sticky top-28">
        <div className="space-y-4 mb-10 pt-4">
          <div className="flex justify-between text-stone-500 font-black text-xs uppercase">
            <span>Subtotal</span>
            <span className="font-mono">R$ {getTotal().toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-stone-500 font-black text-xs uppercase">
            <span>Logística VIP</span>
            <span className="text-emerald-500">Grátis</span>
          </div>
          <div className="pt-6 border-t border-stone-800 flex justify-between items-end mt-6">
            <span className="text-4xl font-black text-white font-mono tracking-tighter">
              R$ {getTotal().toFixed(2)}
            </span>
          </div>
        </div>
        <button
          onClick={() => setView('checkout')}
          className="w-full bg-white text-black font-black py-6 rounded-3xl flex items-center justify-center gap-3 hover:bg-amber-500 transition-all text-lg uppercase tracking-widest"
        >
          Checkout <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

function CheckoutView() {
  const { setView } = useStore();
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-stone-900 border border-stone-800 rounded-[3.5rem] p-12 space-y-7 text-left text-white shadow-3xl">
        <div className="flex items-center gap-5 border-b border-stone-800 pb-10 mb-6">
          <div className="p-5 bg-emerald-500/10 rounded-3xl text-emerald-500 shadow-inner">
            <ShieldCheck size={36} />
          </div>
          <div>
            <h2 className="text-3xl font-black uppercase italic tracking-tighter">
              Entrega Blindada
            </h2>
            <p className="text-stone-500 text-sm font-medium">
              Logística com controle térmico exclusivo.
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <label className="text-[10px] text-stone-500 font-black uppercase tracking-widest ml-2 mb-2 block">
              CEP
            </label>
            <input
              placeholder="00000-000"
              className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none focus:border-amber-500 font-mono text-xl"
            />
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <label className="text-[10px] text-stone-500 font-black uppercase tracking-widest ml-2 mb-2 block">
                Rua
              </label>
              <input className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none focus:border-amber-500 font-bold" />
            </div>
            <div>
              <label className="text-[10px] text-stone-500 font-black uppercase tracking-widest ml-2 mb-2 block">
                Nº
              </label>
              <input className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none font-mono text-lg" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <label className="text-[10px] text-stone-500 font-black uppercase ml-1">
                Bairro/Cidade
              </label>
              <input className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none" />
            </div>
            <div>
              <label className="text-[10px] text-stone-500 font-black uppercase ml-1">
                UF
              </label>
              <input
                maxLength={2}
                className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none uppercase font-black"
              />
            </div>
          </div>
        </div>
        <button
          onClick={() => setView('payment')}
          className="w-full bg-white text-black py-7 rounded-[2rem] font-black shadow-2xl text-xl hover:bg-stone-200 transition-all uppercase tracking-widest"
        >
          Confirmar Endereço
        </button>
      </div>
    </div>
  );
}

function PaymentView() {
  const { getTotal, setView, method, setMethod } = useStore();
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const onSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2500));
    setView('success');
  };

  return (
    <div className="max-w-[500px] mx-auto text-white text-left">
      <div className="bg-stone-900 border border-stone-800 rounded-[3.5rem] p-10 shadow-3xl relative">
        <div className="flex gap-4 mb-10 bg-black/50 p-2 rounded-2xl border border-stone-800">
          <button
            onClick={() => setMethod('card')}
            className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              method === 'card'
                ? 'bg-amber-500 text-black shadow-lg'
                : 'text-stone-500'
            }`}
          >
            Cartão
          </button>
          <button
            onClick={() => setMethod('pix')}
            className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              method === 'pix'
                ? 'bg-amber-500 text-black shadow-lg'
                : 'text-stone-500'
            }`}
          >
            Pix
          </button>
        </div>

        <AnimatePresence mode="wait">
          {method === 'card' ? (
            <motion.div
              key="card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <Lock size={20} className="text-amber-500" />
                  <h3 className="font-black italic uppercase text-lg">
                    Checkout Safe
                  </h3>
                </div>
                <span className="font-mono text-xl text-amber-500 font-black">
                  R$ {getTotal().toFixed(2)}
                </span>
              </div>
              <div className="space-y-4">
                <input
                  placeholder="Número do Cartão"
                  className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none font-mono text-lg"
                />
                <input
                  placeholder="Nome como no Cartão"
                  className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none font-bold uppercase"
                />
                <div className="grid grid-cols-2 gap-6">
                  <input
                    placeholder="MM/AA"
                    className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none text-center font-mono"
                  />
                  <input
                    placeholder="CVV"
                    className="w-full bg-black border border-stone-800 p-6 rounded-2xl outline-none text-center font-mono"
                  />
                </div>
              </div>
              <button
                onClick={onSubmit}
                disabled={loading}
                className="w-full bg-amber-500 py-7 rounded-[2rem] font-black text-black hover:bg-amber-400 transition-all flex justify-center items-center text-xl shadow-2xl uppercase mt-6"
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  'Confirmar Pedido'
                )}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="pix"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center space-y-8"
            >
              <div className="flex justify-center">
                <div className="bg-white p-4 rounded-3xl shadow-2xl">
                  <QrCode size={180} className="text-black" />
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-white font-black text-xl italic uppercase">
                  Pague via Pix
                </h4>
                <p className="text-stone-500 text-sm font-bold">
                  Confirmação automática instantânea.
                </p>
              </div>
              <div className="bg-black/40 border border-stone-800 p-6 rounded-3xl relative">
                <p className="text-[9px] text-stone-400 mb-2 font-black uppercase tracking-widest text-left ml-2">
                  Chave Pix
                </p>
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="text-amber-500 font-mono text-sm truncate flex-1">
                    {PIX_KEY}
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(PIX_KEY);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="p-3 bg-stone-800 rounded-xl hover:bg-amber-500 hover:text-black transition-all"
                  >
                    {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
                  </button>
                </div>
              </div>
              <div className="text-center">
                <p className="text-stone-500 text-xs uppercase mb-1">Total:</p>
                <p className="text-4xl font-black text-white font-mono">
                  R$ {getTotal().toFixed(2)}
                </p>
              </div>
              <button
                onClick={onSubmit}
                className="w-full bg-amber-500 py-7 rounded-[2rem] font-black text-black text-xl uppercase tracking-widest shadow-2xl"
              >
                Já paguei o Pix
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SuccessView() {
  const { getTotal, resetAll } = useStore();
  return (
    <div className="max-w-xl mx-auto text-white">
      <Confetti
        width={typeof window !== 'undefined' ? window.innerWidth : 0}
        height={typeof window !== 'undefined' ? window.innerHeight : 0}
        recycle={false}
        numberOfPieces={500}
        colors={['#fbbf24', '#ffffff', '#00a650']}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-stone-900 rounded-[4rem] overflow-hidden shadow-3xl border border-stone-800"
      >
        <div className="bg-[#00a650] p-20 text-center relative overflow-hidden">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl"
          >
            <Check className="text-[#00a650]" size={50} strokeWidth={4} />
          </motion.div>
          <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2 text-white">
            Compra Aprovada!
          </h2>
          <p className="opacity-90 font-bold text-lg text-white">
            Sua Páscoa agora é ChocoElite.
          </p>
        </div>
        <div className="p-12 space-y-10 text-left">
          <div className="flex justify-between items-center bg-stone-950 p-6 rounded-3xl">
            <span className="text-stone-500 font-black uppercase text-[10px] tracking-widest">
              Total Liquidado
            </span>
            <span className="text-emerald-500 font-black font-mono text-3xl">
              R$ {getTotal().toFixed(2)}
            </span>
          </div>
          <button
            onClick={resetAll}
            className="w-full bg-white text-black font-black py-6 rounded-[2rem] shadow-2xl hover:bg-stone-200 transition-all text-xl uppercase tracking-widest"
          >
            Nova Compra
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function StoreApp() {
  const { view, items, setView } = useStore();
  return (
    <main className="min-h-screen bg-[#0c0a09] font-sans selection:bg-amber-500/30 pb-20 overflow-x-hidden">
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-3xl border-b border-stone-800/50">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-6 text-white">
            {view !== 'store' && view !== 'success' && (
              <button
                onClick={() => setView('store')}
                className="p-3 text-stone-400 hover:text-white bg-stone-900 rounded-2xl border border-stone-800 transition-all shadow-inner"
              >
                <ArrowLeft size={24} />
              </button>
            )}
            <Logo />
          </div>
          <button
            onClick={() => setView('cart')}
            className="relative p-4 text-white bg-[#1c1917] rounded-[1.2rem] border border-stone-800 hover:border-amber-500/50 transition-all shadow-xl"
          >
            <ShoppingBag size={24} />
            {items.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-amber-500 text-black text-[11px] font-black w-7 h-7 rounded-full flex items-center justify-center border-[3px] border-[#0c0a09] shadow-lg"
              >
                {items.length}
              </motion.span>
            )}
          </button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {view === 'store' && <StoreView key="store" />}
          {view === 'cart' && <CartView key="cart" />}
          {view === 'checkout' && <CheckoutView key="checkout" />}
          {view === 'payment' && <PaymentView key="payment" />}
          {view === 'success' && <SuccessView key="success" />}
        </AnimatePresence>
      </div>
    </main>
  );
}
