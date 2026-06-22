import React, { useState } from 'react';
import RegisterPage from './components/RegisterPage';
import GamePage from './components/GamePage';
import ResultPage from './components/ResultPage';
import { submitGameSession } from './lib/storage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'register' | 'game' | 'result'>('register');
  const [userName, setUserName] = useState('');
  const [startedAt, setStartedAt] = useState('');
  const [durationSeconds, setDurationSeconds] = useState(0);
  
  // Scored state
  const [scores, setScores] = useState<{
    final: number;
    identification: number;
    quality: number;
    reasoning: number;
  } | null>(null);

  // Store selections of game for the results analysis page
  const [placements, setPlacements] = useState<any>(null);
  const [qualityJudgements, setQualityJudgements] = useState<any>(null);
  const [reasonSelections, setReasonSelections] = useState<any>(null);

  const handleRegister = (name: string) => {
    setUserName(name);
    setStartedAt(new Date().toISOString());
    setCurrentPage('game');
  };

  const handleGameSubmit = async (
    calculatedScores: any,
    finalPlacements: any,
    finalQualityJudgements: any,
    finalReasonSelections: any,
    totalSeconds: number
  ) => {
    setScores(calculatedScores);
    setPlacements(finalPlacements);
    setQualityJudgements(finalQualityJudgements);
    setReasonSelections(finalReasonSelections);
    setDurationSeconds(totalSeconds);

    const sessionId = window.crypto?.randomUUID ? window.crypto.randomUUID() : (Math.random().toString(36).substring(2) + Date.now().toString(36));

    const submissionPayload = {
      id: sessionId,
      user_name: userName,
      started_at: startedAt,
      submitted_at: new Date().toISOString(),
      duration_seconds: totalSeconds,
      final_score: calculatedScores.final,
      identification_score: calculatedScores.identification,
      quality_score: calculatedScores.quality,
      reasoning_score: calculatedScores.reasoning,
      answers: {
        placements: finalPlacements,
        qualityJudgements: finalQualityJudgements,
        reasonSelections: finalReasonSelections
      }
    };

    // Asynchronously submit or save session to local/supabase
    try {
      await submitGameSession(submissionPayload);
    } catch (e) {
      console.error('Error saving session:', e);
    }

    setCurrentPage('result');
  };

  const handleRestart = () => {
    // Reset game states
    setScores(null);
    setPlacements(null);
    setQualityJudgements(null);
    setReasonSelections(null);
    setDurationSeconds(0);
    setCurrentPage('register');
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 selection:bg-indigo-100 selection:text-indigo-900">
      {currentPage === 'register' && (
        <RegisterPage onRegister={handleRegister} />
      )}
      {currentPage === 'game' && (
        <GamePage userName={userName} onGameSubmit={handleGameSubmit} />
      )}
      {currentPage === 'result' && scores && (
        <ResultPage
          userName={userName}
          scores={scores}
          placements={placements}
          qualityJudgements={qualityJudgements}
          reasonSelections={reasonSelections}
          durationSeconds={durationSeconds}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
