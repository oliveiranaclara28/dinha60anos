'use client';

import { useState, useRef, useEffect } from 'react';

export default function Jukebox() {
  const musicas = [
    { id: 1, titulo: "Emoções", url: "/audio/emocoes.mp3" },
    { id: 2, titulo: "O Côncavo e o Convexo", url: "/audio/oconcavoeoconvexo.mp3" },
    { id: 3, titulo: "Eu e Você Sempre", url: "/audio/euevocesempre.mp3" },
    { id: 4, titulo: "Velocidade da Luz", url: "/audio/velocidadedaluz.mp3" },
    { id: 5, titulo: "Aquarela Brasileira", url: "/audio/aquarelabrasileira.mp3" },
    { id: 6, titulo: "Te Vivo", url: "/audio/tevivo.mp3" },
    { id: 7, titulo: "Um Mundo Só Pra Nós", url: "/audio/ummundosopranos.mp3" },
    { id: 8, titulo: "Unbreak My Heart", url: "/audio/unbreakmyheart.mp3" },
    { id: 9, titulo: "How Could an Angel Break My Heart", url: "/audio/howcouldanangelbreakmyheart.mp3" },
    { id: 10, titulo: "Without You", url: "/audio/withoutyou.mp3" },
    { id: 11, titulo: "I Have Nothing", url: "/audio/ihavenothing.mp3" },
    { id: 12, titulo: "You Are My Love", url: "/audio/youaremylove.mp3" },
    { id: 13, titulo: "She's Like The Wind", url: "/audio/sheslikethewind.mp3" },
    { id: 14, titulo: "I Don't Wanna To Talk About It", url: "/audio/idontwannatotalkaboutit.mp3" },
    { id: 15, titulo: "Love By Grace", url: "/audio/lovebygrace.mp3" },
    { id: 16, titulo: "Careless Whisper", url: "/audio/carelesswhisper.mp3" },
    { id: 17, titulo: "Take My Breath Away", url: "/audio/takemybreathaway.mp3" },
    { id: 18, titulo: "How Can I Go On", url: "/audio/howcanigoon.mp3" },
  ];

  const [musicaAtual, setMusicaAtual] = useState(musicas[0]);
  const [tocando, setTocando] = useState(false);
  
  // Novos estados para controlar o tempo da música
  const [tempoAtual, setTempoAtual] = useState(0);
  const [duracao, setDuracao] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = musicaAtual.url; 
      audioRef.current.load();
      // Zera o timer ao trocar de faixa
      setTempoAtual(0);
      setDuracao(0);
      if (tocando) {
        audioRef.current.play().catch(err => console.log("Aguardando arquivo de áudio:", err));
      }
    }
  }, [musicaAtual]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (tocando) {
      audioRef.current.pause();
      setTocando(false);
    } else {
      audioRef.current.play().then(() => setTocando(true)).catch(err => console.error(err));
    }
  };

  const selecionarMusica = (musica) => {
    setMusicaAtual(musica);
    setTocando(true);
    setTimeout(() => {
      if (audioRef.current) audioRef.current.play().catch(err => console.log(err));
    }, 150);
  };

  // Novas funções para gerenciar a barra de progresso
  const atualizarTempo = () => {
    if (audioRef.current) setTempoAtual(audioRef.current.currentTime);
  };

  const carregarMetadados = () => {
    if (audioRef.current) setDuracao(audioRef.current.duration);
  };

  const arrastarBarrinha = (e) => {
    const novoTempo = parseFloat(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = novoTempo;
    setTempoAtual(novoTempo);
  };

  const formatarTempo = (segundos) => {
    if (isNaN(segundos)) return '0:00';
    const mins = Math.floor(segundos / 60);
    const segs = Math.floor(segundos % 60);
    return `${mins}:${segs < 10 ? '0' : ''}${segs}`;
  };

  return (
    <div className="bg-gradient-to-br from-stone-900 to-stone-950 text-stone-100 p-6 rounded-3xl shadow-2xl max-w-md mx-auto border-4 border-amber-500 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 animate-pulse"></div>
      
      <div className="text-center mb-4 mt-2">
        <h3 className="font-serif text-2xl font-bold text-amber-400 tracking-wider">JUKEBOX DA ZENILDA</h3>
        <p className="text-xs text-stone-400 italic">Algumas canções que você gosta</p>
      </div>

      <div className="flex justify-center my-6">
        <div className={`w-32 h-32 bg-stone-950 rounded-full border-4 border-stone-800 flex items-center justify-center relative shadow-md shadow-black transition-transform duration-1000 ${tocando ? 'animate-spin [animation-duration:6s]' : ''}`}>
          
          <div className="w-20 h-20 rounded-full border-2 border-stone-900 overflow-hidden relative bg-stone-800 shadow-inner flex items-center justify-center">
            <img 
              src="/fotos/foto10.jpg.JPG" 
              alt="Foto do centro da Jukebox" 
              className="w-full h-full object-cover filter brightness-95 contrast-105"
            />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 bg-[#faf7f0] rounded-full border border-stone-900 shadow-md"></div>
            </div>
          </div>

        </div>
      </div>

      {/* Adicionado os listeners de tempo e metadados no áudio */}
      <audio 
        ref={audioRef} 
        src={musicaAtual.url} 
        onTimeUpdate={atualizarTempo}
        onLoadedMetadata={carregarMetadados}
        onEnded={() => {
          setTocando(false);
          setTempoAtual(0);
        }} 
      />

      <div className="bg-stone-950 p-3 rounded-xl mb-3 text-center border border-stone-800/60 shadow-inner">
        <div className="text-[10px] text-amber-500 font-mono tracking-widest uppercase mb-1">
          {tocando ? "• REPRODUZINDO" : "|| PAUSADO"}
        </div>
        <div className="font-medium text-sm text-stone-200 truncate px-2">
          {musicaAtual.titulo}
        </div>
      </div>

      {/* NOVA ÁREA DA BARRINHA DE PROGRESSO (Perfeitamente integrada ao tema escuro) */}
      <div className="space-y-1 px-1 mb-4">
        <input
          type="range"
          min="0"
          max={duracao || 100}
          value={tempoAtual}
          onChange={arrastarBarrinha}
          className="w-full h-1 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none"
          style={{
            background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${(tempoAtual / (duracao || 1)) * 100}%, #292524 ${(tempoAtual / (duracao || 1)) * 100}%, #292524 100%)`
          }}
        />
        <div className="flex justify-between text-[10px] font-mono text-stone-400">
          <span>{formatarTempo(tempoAtual)}</span>
          <span>{formatarTempo(duracao)}</span>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <button
          onClick={handlePlayPause}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-xl shadow-lg transition-all active:scale-95 ${tocando ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-amber-500 hover:bg-amber-600 text-stone-900'}`}
        >
          {tocando ? "⏸" : "▶"}
        </button>
      </div>

      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
        {musicas.map((musica) => (
          <button
            key={musica.id}
            onClick={() => selecionarMusica(musica)}
            className={`w-full text-left p-2.5 text-xs rounded-lg transition-all flex items-center justify-between border ${
              musicaAtual.id === musica.id 
                ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-semibold' 
                : 'bg-stone-800/40 border-stone-800 hover:bg-stone-800 text-stone-400'
            }`}
          >
            <span className="truncate pr-2">{musica.id}. {musica.titulo}</span>
            {musicaAtual.id === musica.id && tocando && <span className="text-amber-400 animate-bounce">♫</span>}
          </button>
        ))}
      </div>
    </div>
  );
}