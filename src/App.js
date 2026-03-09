import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import './App.css';

const QUESTIONS = [
  { 
    question: "Peygamber Efendimizin Ay'ı ikiye ayırma mucizesi hangi surede anlatılır?", 
    options: ["Fatiha Suresi", "Rahman Suresi", "Kamer Suresi", "Yasin Suresi"], 
    answer: "Kamer Suresi" 
  },
  { 
    question: "Ay'ın ikiye ayrılması mucizesi neden gerçekleşmiştir?", 
    options: ["İnsanlara yağmur yağdırmak için", "Müşriklerin Peygamber Efendimizden mucize istemesi üzerine", "Savaşı kazanmak için", "Geceyi aydınlatmak için"], 
    answer: "Müşriklerin Peygamber Efendimizden mucize istemesi üzerine" 
  },
  { 
    question: "Ay'ın ikiye ayrılması mucizesi hangi şehirde gerçekleşmiştir?", 
    options: ["Medine", "Kudüs", "Mekke", "Taif"], 
    answer: "Mekke" 
  },
  { 
    question: "Ay'ın ikiye ayrılması mucizesine İslam'da verilen isim nedir?", 
    options: ["Hicret", "Miraç", "Kamer mucizesi", "Bedir"], 
    answer: "Kamer mucizesi" 
  },
  { 
    question: "Ay'ın ikiye ayrılması mucizesini gören bazı Mekkeliler bu olay hakkında ne söylemişlerdir?", 
    options: ["Bunun bir rüya olduğunu söylemişlerdir", "Bunun sihir olduğunu söylemişlerdir", "Bunun güneş tutulması olduğunu söylemişlerdir", "Bunun yıldız kayması olduğunu söylemişlerdir"], 
    answer: "Bunun sihir olduğunu söylemişlerdir" 
  }
];

function App() {
  const [step, setStep] = useState('splash');
  const [userName, setUserName] = useState('');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [time, setTime] = useState(0);
  const [templateFlash, setTemplateFlash] = useState('');

  useEffect(() => {
    let splashTimer;
    if (step === 'splash') {
      splashTimer = setTimeout(() => {
        setStep('welcome');
      }, 1500); 
    }
    return () => clearTimeout(splashTimer);
  }, [step]);

  useEffect(() => {
    let timer;
    if (step === 'quiz') {
      timer = setInterval(() => setTime((prev) => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [step]);

  const startTest = () => {
    if (userName.trim() === '') return alert('Lütfen adınızı giriniz!');
    setStep('quiz');
  };

  const handleAnswer = (selectedOption) => {
    if (userAnswers[currentQIndex]) return;

    const isCorrect = selectedOption === QUESTIONS[currentQIndex].answer;
    setTemplateFlash(isCorrect ? 'template-correct' : 'template-wrong');
    setUserAnswers({ ...userAnswers, [currentQIndex]: selectedOption });

    if (isCorrect) {
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }

    setTimeout(() => {
      setTemplateFlash('');
    }, 1000);
  };

  // Loglama silindiği için bitiş fonksiyonu çok sadeleşti
  const finishTest = () => {
    setStep('result');
  };

  if (step === 'splash') {
    return <div className="splash-screen splash-fade"></div>;
  }

  if (step === 'welcome') {
    return (
      <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
        <div className="container">
          <h1>Hoş Geldiniz</h1>
          <p>Lütfen teste başlamadan önce adınızı girin.</p>
          <input 
            type="text" 
            placeholder="Adınız Soyadınız" 
            value={userName} 
            onChange={(e) => setUserName(e.target.value)} 
          />
          <br />
          <button className="btn" onClick={startTest}>Teste Başla</button>
        </div>
      </div>
    );
  }

  if (step === 'result') {
    let correct = 0, wrong = 0, empty = 0;
    QUESTIONS.forEach((q, index) => {
      if (!userAnswers[index]) empty++;
      else if (userAnswers[index] === q.answer) correct++;
      else wrong++;
    });

    return (
      <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
        <div className="container">
          <h2>Tebrikler, {userName}!</h2>
          <p>Testi tamamladın. İşte sonuçların:</p>
          <div className="results-grid">
            <div className="result-card" style={{color: '#4caf50'}}>Doğru: {correct}</div>
            <div className="result-card" style={{color: '#f44336'}}>Yanlış: {wrong}</div>
            <div className="result-card" style={{color: '#ff9800'}}>Boş: {empty}</div>
            <div className="result-card" style={{color: '#5bc0be'}}>Süre: {time} sn</div>
          </div>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[currentQIndex];
  const hasAnswered = !!userAnswers[currentQIndex];

  return (
    <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
      <div className={`container ${templateFlash}`}>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
          <span>Soru: {currentQIndex + 1} / {QUESTIONS.length}</span>
          <span>Süre: {time} sn</span>
        </div>
        
        <h2>{q.question}</h2>
        
        <div className="options">
          {q.options.map((option, idx) => {
            let btnClass = "option-btn ";
            if (hasAnswered) {
              if (option === q.answer) btnClass += "flash-correct";
              else if (option === userAnswers[currentQIndex]) btnClass += "flash-wrong";
            }

            return (
              <button 
                key={idx} 
                className={btnClass}
                onClick={() => handleAnswer(option)}
                disabled={hasAnswered}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="navigation">
          <button className="btn" 
            onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
            disabled={currentQIndex === 0}>Önceki Soru</button>

          {currentQIndex === QUESTIONS.length - 1 ? (
            <button className="btn" onClick={finishTest} style={{backgroundColor: '#4caf50'}}>Sonuçları Gör</button>
          ) : (
            <button className="btn" 
              onClick={() => setCurrentQIndex(prev => Math.min(QUESTIONS.length - 1, prev + 1))}>Sonraki Soru</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;