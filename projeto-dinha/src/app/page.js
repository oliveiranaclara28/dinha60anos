'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Jukebox from './components/Jukebox';

export default function Home() {
  const [iniciou, setIniciou] = useState(false);
  const [fotoExpandida, setFotoExpandida] = useState(null);

  const momentos = [
    {
      url: '/fotos/foto06.jpg.JPG',
      ano: '2007',
      legenda: 'Nós duas no batizado.'
    },
    {
      url: '/fotos/foto07.jpg.JPG',
      ano: '2007',
      legenda: 'Outra foto do meu batizado.'
    }, 
    {
      url: '/fotos/foto08.jpg.JPG',
      ano: '2007',
      legenda: 'Olha nós de novo no batizado.'
    },
    {
      url: '/fotos/foto01.jpg.JPG',
      ano: '2008',
      legenda: 'Meu aniversário de 3 anos'
    },
    {
      url: '/fotos/foto09.jpg.JPG',
      ano: '2008',
      legenda: 'A gente no carnaval de 2008, com o celtinha de fundo.'
    },
    {
      url: '/fotos/foto02.jpg.JPG',
      ano: '2009',
      legenda: 'Meu aniversário de 4 anos, quando a senhora me deu o fogãozinho.'
    },
    {
      url: '/fotos/foto04.jpg.JPG',
      ano: '2011',
      legenda: 'Meu aniversário de 6 anos com uma pose que a senhora inventou na hora.'
    },
    {
      url: '/fotos/foto05.jpg.JPG',
      ano: '2011',
      legenda: 'Agora uma pose mais normal, mas ainda assim super estilosa, né?'
    },
  ];

  return (
    <main className="min-h-screen bg-yellow-50 text-stone-800 flex flex-col items-center justify-center p-4 selection:bg-amber-200 overflow-x-hidden">
      
      {!iniciou ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border-2 border-amber-100 relative"
        >
          <h1 className="text-4xl font-bold font-serif text-stone-900 mb-2 tracking-wide">
            Feliz Aniversário, Dinha!
          </h1>
          <div className="h-0.5 w-16 bg-amber-400 mx-auto mb-4"></div>
          
          <p className="text-stone-600 text-sm leading-relaxed mb-8 italic">
            Um mini carrossel de fotos e músicas em comemoração de seus 60 anos.
          </p>
          
          <button
            onClick={() => setIniciou(true)}
            className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-full text-xs tracking-widest uppercase transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Abrir
          </button>
        </motion.div>
      ) : (
        <div className="w-full max-w-4xl flex flex-col gap-8 py-4 transition-all duration-500">
          
          <div className="text-center">
            <button 
              onClick={() => setIniciou(false)}
              className="text-xs text-stone-400 hover:text-stone-700 transition-colors bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-200"
            >
              ← Voltar para o início
            </button>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-1"
          >
            <h2 className="text-4xl font-black font-serif text-stone-900 tracking-tight">
              Nossa Linha do Tempo
            </h2>
            <p className="text-amber-600 font-serif italic text-sm font-medium">
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-3xl shadow-md border-2 border-dashed border-amber-300 text-center max-w-2xl mx-auto"
          >
            <h3 className="font-serif font-bold text-stone-900 text-lg mt-1 mb-2">Oi Dinha,</h3>
            <p className="text-stone-600 text-sm leading-relaxed italic px-4">
              "Preparei essa linha do tempo para passearmos um pouco pelas nossas recordações. Role a página para baixo, escolha uma música na Jukebox e relembre esses momentos tão especiais!"
            </p>
          </motion.div>

          {/* ESTRUTURA DA LINHA DO TEMPO */}
          <div className="relative border-l-2 border-amber-300/60 ml-4 md:ml-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:bottom-0 md:before:w-0.5 md:before:bg-amber-300/60 md:border-l-0 py-8 space-y-12">
            
            {momentos.map((momento, index) => {
              const ehPar = index % 2 === 0;
              
              return (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center w-full ${
                    ehPar ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="absolute -left-[9px] md:left-1/2 md:-ml-2 w-4 h-4 rounded-full bg-amber-500 border-4 border-yellow-50 z-10 shadow-sm shadow-amber-900/30"></div>

                  <div className="w-full md:w-1/2 pl-6 md:pl-0 md:px-8">
                    <div 
                      onClick={() => setFotoExpandida(momento)}
                      className="bg-white p-4 pb-5 rounded-sm shadow-md border border-stone-200 transform transition-all duration-300 hover:scale-103 hover:shadow-xl cursor-zoom-in group max-w-sm mx-auto md:mx-0"
                    >
                      <span className="inline-block bg-amber-100 text-amber-900 font-mono text-xs font-bold px-2.5 py-1 rounded-full mb-3 tracking-wider">
                        📅 {momento.ano}
                      </span>

                      <div className="overflow-hidden bg-stone-50 aspect-square relative border border-stone-100">
                        <Image 
                          src={momento.url} 
                          alt={`Foto do ano ${momento.ano}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 384px"
                          className="object-cover filter contrast-[1.01] brightness-[1.01]"
                        />
                      </div>
                      
                      <p className="mt-4 text-center font-serif text-stone-600 text-xs italic leading-relaxed px-1 border-t border-stone-100 pt-3">
                        {momento.legenda}
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:block w-1/2"></div>
                </motion.div>
              );
            })}

          </div>

          <div className="mt-6">
            <Jukebox />
          </div>

          {/* TEXTO FINAL CORRIGIDO */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="bg-white p-6 md:p-8 rounded-3xl shadow-md border border-amber-200/70 max-w-xl w-full mx-auto text-center mt-4 relative"
          >
            <div className="text-stone-700 text-sm font-serif italic leading-relaxed space-y-4 px-2 text-justify md:text-center">
              <p>
                "Esse carrossel é só uma minúscula partícula de todos os nossos momentos, mas foi o jeito que encontrei de presenteá-la. A nossa ligação é a coisa mais bonita que tenho em minha vida, o amor e a admiração que tenho pela senhora é algo sobrenatural, acredito piamente que seja de vidas passadas, pois não há possibilidade que em apenas uma vida a gente consiga criar um elo tão forte e profundo."
              </p>
              <p>
                "Tenho a certeza de que não conseguirei ser nem um terço do que és, mas vale a tentativa. Poder celebrar seus 60 anos é uma bênção, tê-la em minha vida é um privilégio divino. Sei que a senhora diz que 'não precisa tá colado pra tá junto', mas pra gente não se aplica essa regra."
              </p>
              <p>
                "Não há ninguém em minha vida que não saiba da sua existência, pois eu falo de maneira orgulhosa sobre a melhor pessoa que Deus poderia ter posto em minha vida, e agradeço a Ele por sua presença nela. Uma vez o Luan Santana deu uma entrevista e disse que queria uma frase mais forte que eu te amo, e ele então escreveu: 'te vivo', que além de amar a gente possa viver quem a gente ama, representando carregar a pessoa sempre nas lembranças e tê-la como parte essencial da própria vida, indo além de um simples sentimento. Então sendo assim, eu não te amo, eu te vivo."
              </p>
            </div>
          </motion.div>

          <footer className="text-center text-xs text-stone-400 font-serif pt-4 border-t border-amber-200 mt-4">
            Feito com todo o carinho do mundo para a melhor madrinha do mundo!
          </footer>

        </div>
      )}

      {/* MODAL DO ZOOM COM TRANSIÇÃO ULTRA SUAVE (ANIMATEPRESENCE) */}
      <AnimatePresence>
        {fotoExpandida && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4"
            onClick={() => setFotoExpandida(null)}
          >
            <button 
              className="absolute top-4 right-4 text-white hover:text-amber-400 text-2xl font-bold bg-white/10 hover:bg-white/20 w-11 h-11 rounded-full flex items-center justify-center transition-all z-50"
              onClick={() => setFotoExpandida(null)}
            >
              ✕
            </button>

            {/* Foto expande como um "Pop-up" elástico elegante */}
            <motion.div 
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white p-4 pb-16 rounded-sm shadow-2xl max-w-full sm:max-w-md border border-stone-300 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-stone-50 rounded-sm flex items-center justify-center">
                <Image 
                  src={fotoExpandida.url} 
                  alt="Foto ampliada" 
                  width={600}
                  height={600}
                  priority
                  className="max-h-[60vh] w-auto max-w-full object-contain mx-auto"
                />
              </div>
              
              <div className="absolute bottom-3 left-4 right-4 text-center">
                <div className="font-mono text-[11px] font-bold text-amber-600 tracking-widest mb-0.5">
                  {fotoExpandida.ano}
                </div>
                <div className="font-serif text-stone-500 italic text-xs leading-tight">
                  "{fotoExpandida.legenda}"
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}