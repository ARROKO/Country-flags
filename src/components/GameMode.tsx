import { useState, useEffect } from 'react';
import { ArrowRight, RefreshCw, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import type { Country } from '../types';

interface GameModeProps {
  countries: Country[];
}

const QUESTIONS_PER_SESSION = 10;

export const GameMode = ({ countries }: GameModeProps) => {
  const [targetCountry, setTargetCountry] = useState<Country | null>(null);
  const [options, setOptions] = useState<Country[]>([]);
  const [score, setScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(1); // Numéro de la question actuelle
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);

  // Initialisation d'une manche
  const startRound = () => {
    if (countries.length < 4) return;

    // Choisir le pays cible
    const randomIndex = Math.floor(Math.random() * countries.length);
    const target = countries[randomIndex];
    
    // Choisir 3 leurres
    const distractors: Country[] = [];
    while (distractors.length < 3) {
      const random = countries[Math.floor(Math.random() * countries.length)];
      if (random.cca3 !== target.cca3 && !distractors.find(c => c.cca3 === random.cca3)) {
        distractors.push(random);
      }
    }

    // Mélanger les options
    const allOptions = [...distractors, target].sort(() => Math.random() - 0.5);

    setTargetCountry(target);
    setOptions(allOptions);
    setSelectedAnswer(null);
  };

  const handleNext = () => {
    if (questionCount >= QUESTIONS_PER_SESSION) {
      setIsGameOver(true);
    } else {
      setQuestionCount(c => c + 1);
      startRound();
    }
  };

  const restartGame = () => {
    setScore(0);
    setQuestionCount(1);
    setIsGameOver(false);
    startRound();
  };

  // Démarrer le jeu au montage
  useEffect(() => {
    if (countries.length > 0) {
      startRound();
    }
  }, [countries]);

  const handleGuess = (country: Country) => {
    if (selectedAnswer || !targetCountry) return; // Empêcher le double clic

    setSelectedAnswer(country.cca3);
    const correct = country.cca3 === targetCountry.cca3;
    if (correct) setScore(s => s + 1);
  };

  if (!targetCountry) return null;

  // --- ÉCRAN DE RÉSULTATS ---
  if (isGameOver) {
    return (
      <div className="max-w-2xl mx-auto pt-20 text-center animate-in zoom-in-95 duration-500">
        <div className="bg-[#18181b] p-12 rounded-2xl border border-white/5 shadow-2xl">
          <div className="inline-flex p-4 rounded-full bg-neutral-800 mb-6">
            <Trophy className="w-12 h-12 text-yellow-500" />
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-2 uppercase tracking-widest">Session Terminée</h2>
          <p className="text-neutral-500 mb-10">Voici votre rapport de performance</p>
          
          <div className="text-8xl font-black text-white mb-4">
            {score}<span className="text-4xl text-neutral-600">/{QUESTIONS_PER_SESSION}</span>
          </div>

          <div className="mb-12">
            {score === QUESTIONS_PER_SESSION && <span className="text-emerald-400 font-bold uppercase tracking-widest">Performance Parfaite !</span>}
            {score >= 7 && score < QUESTIONS_PER_SESSION && <span className="text-blue-400 font-bold uppercase tracking-widest">Excellent travail</span>}
            {score >= 5 && score < 7 && <span className="text-yellow-400 font-bold uppercase tracking-widest">Pas mal, continuez !</span>}
            {score < 5 && <span className="text-red-400 font-bold uppercase tracking-widest">Entraînement requis</span>}
          </div>

          <button
            onClick={restartGame}
            className="bg-white text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors inline-flex items-center gap-2"
          >
            <RefreshCw size={20} />
            Nouvelle Session
          </button>
        </div>
      </div>
    );
  }

  // --- ÉCRAN DE JEU ---
  return (
    <div className="max-w-4xl mx-auto pt-10 animate-in fade-in duration-500">
      
      {/* Header du jeu */}
      <div className="flex justify-between items-end mb-12 border-b border-neutral-800 pb-4">
        <div>
          <h2 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-1">Session d'entraînement</h2>
          <p className="text-2xl text-white font-light">Question {questionCount} / {QUESTIONS_PER_SESSION}</p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-mono text-white">{score}</div>
          <p className="text-xs text-neutral-500 uppercase tracking-widest">Points</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Zone Drapeau */}
        <div className="aspect-[4/3] bg-[#1E1E1E] relative rounded-sm shadow-2xl flex items-center justify-center p-8 border border-white/5">
          <img 
            src={targetCountry.flags.svg} 
            alt="Drapeau à deviner" 
            className="w-full h-auto max-h-full object-contain shadow-lg"
          />
        </div>

        {/* Zone Options */}
        <div className="flex flex-col gap-4">
          <p className="text-neutral-400 text-sm uppercase tracking-widest mb-4">Sélectionnez le pays correspondant :</p>
          
          {options.map((country) => {
            const isSelected = selectedAnswer === country.cca3;
            const isTarget = targetCountry.cca3 === country.cca3;
            
            // Gestion des styles selon l'état du jeu
            let btnStyle = "border-neutral-700 text-neutral-300 hover:border-white hover:text-white";
            if (selectedAnswer) {
              if (isTarget) btnStyle = "bg-emerald-900/30 border-emerald-500 text-emerald-400"; // La bonne réponse
              else if (isSelected && !isTarget) btnStyle = "bg-red-900/30 border-red-500 text-red-400 opacity-50"; // Mauvaise réponse sélectionnée
              else btnStyle = "border-neutral-800 text-neutral-600 opacity-50"; // Les autres
            }

            return (
              <button
                key={country.cca3}
                onClick={() => handleGuess(country)}
                disabled={!!selectedAnswer}
                className={`p-4 border text-left transition-all duration-200 text-lg font-light flex justify-between items-center group ${btnStyle}`}
              >
                <span>{country.translations?.fra?.common || country.name.common}</span>
                {selectedAnswer && isTarget && <CheckCircle2 size={20} />}
                {selectedAnswer && isSelected && !isTarget && <XCircle size={20} />}
              </button>
            );
          })}

          {/* Bouton Suivant */}
          {selectedAnswer && (
            <button
              onClick={handleNext}
              className="mt-6 bg-white text-black py-4 px-6 font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
            >
              {questionCount === QUESTIONS_PER_SESSION ? 'Voir les résultats' : 'Question Suivante'} 
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};