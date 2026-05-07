```react
import React, { useState, useEffect } from 'react';

// مجموعة من أسئلة المضارع البسيط
const QUESTIONS = [
  { q: "He ___ football every day.", options: ["plays", "play", "playing"], answer: "plays" },
  { q: "They ___ not like pizza.", options: ["do", "does", "are"], answer: "do" },
  { q: "___ she go to school by bus?", options: ["Does", "Do", "Is"], answer: "Does" },
  { q: "I ___ usually wake up at 7 AM.", options: ["wake", "wakes", "waking"], answer: "wake" },
  { q: "My cat ___ a lot during the day.", options: ["sleeps", "sleep", "sleeping"], answer: "sleeps" },
  { q: "We ___ happy to see you.", options: ["are", "is", "am"], answer: "are" },
  { q: "The sun ___ in the east.", options: ["rises", "rise", "rising"], answer: "rises" },
  { q: "___ you have a pen?", options: ["Do", "Does", "Are"], answer: "Do" },
  { q: "She ___ her homework after lunch.", options: ["does", "do", "doing"], answer: "does" },
  { q: "Water ___ at 100 degrees.", options: ["boils", "boil", "boiling"], answer: "boils" },
  { q: "He ___ speak French.", options: ["doesn't", "don't", "isn't"], answer: "doesn't" },
  { q: "Birds ___ in the sky.", options: ["fly", "flies", "flying"], answer: "fly" },
  { q: "My father ___ a doctor.", options: ["is", "are", "am"], answer: "is" },
  { q: "___ it rain a lot in winter?", options: ["Does", "Do", "Is"], answer: "Does" },
  { q: "I ___ a new car.", options: ["have", "has", "having"], answer: "have" },
  { q: "She ___ to music every night.", options: ["listens", "listen", "listening"], answer: "listens" },
  { q: "They ___ English very well.", options: ["speak", "speaks", "speaking"], answer: "speak" },
  { q: "We ___ watch TV in the morning.", options: ["don't", "doesn't", "aren't"], answer: "don't" },
  { q: "Ali ___ an apple every day.", options: ["eats", "eat", "eating"], answer: "eats" },
  { q: "___ your brother play tennis?", options: ["Does", "Do", "Are"], answer: "Does" }
];

export default function App() {
  const [gameState, setGameState] = useState('start'); // start, playing, end
  const [ropePosition, setRopePosition] = useState(0); // -10 (Blue wins) to +10 (Red wins)
  
  const [questionA, setQuestionA] = useState(null);
  const [questionB, setQuestionB] = useState(null);
  
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  
  const [wrongA, setWrongA] = useState(false);
  const [wrongB, setWrongB] = useState(false);

  const WIN_SCORE = 10;

  // اختيار سؤال عشوائي
  const getRandomQuestion = () => {
    return QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
  };

  const startGame = () => {
    setScoreA(0);
    setScoreB(0);
    setRopePosition(0);
    setQuestionA(getRandomQuestion());
    setQuestionB(getRandomQuestion());
    setGameState('playing');
  };

  // التحقق من الفوز
  useEffect(() => {
    if (ropePosition <= -WIN_SCORE) {
      setGameState('end');
    } else if (ropePosition >= WIN_SCORE) {
      setGameState('end');
    }
  }, [ropePosition]);

  const handleAnswerA = (selectedOption) => {
    if (wrongA || gameState !== 'playing') return;

    if (selectedOption === questionA.answer) {
      setScoreA(s => s + 1);
      setRopePosition(p => Math.max(p - 1, -WIN_SCORE));
      setQuestionA(getRandomQuestion());
    } else {
      // عقاب بسيط عند الإجابة الخاطئة (إيقاف الأزرار لثانية)
      setWrongA(true);
      setTimeout(() => {
        setWrongA(false);
        setQuestionA(getRandomQuestion());
      }, 1000);
    }
  };

  const handleAnswerB = (selectedOption) => {
    if (wrongB || gameState !== 'playing') return;

    if (selectedOption === questionB.answer) {
      setScoreB(s => s + 1);
      setRopePosition(p => Math.min(p + 1, WIN_SCORE));
      setQuestionB(getRandomQuestion());
    } else {
      setWrongB(true);
      setTimeout(() => {
        setWrongB(false);
        setQuestionB(getRandomQuestion());
      }, 1000);
    }
  };

  // شاشة البداية
  if (gameState === 'start') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100 font-sans text-center p-4">
        <h1 className="text-5xl font-bold text-gray-800 mb-6 tracking-wide">لعبة شد الحبل</h1>
        <h2 className="text-3xl font-semibold text-blue-600 mb-10">المضارع البسيط - Present Simple</h2>
        <p className="text-gray-600 text-lg mb-10 max-w-lg">
          تنافس مع صديقك! أجب على أسئلة القواعد الإنجليزية بشكل صحيح وأسرع من منافسك لكي تسحب الحبل نحو منطقتك وتفوز.
        </p>
        <button 
          onClick={startGame}
          className="px-10 py-4 bg-green-500 hover:bg-green-600 text-white text-2xl font-bold rounded-full shadow-lg transform transition hover:scale-105"
        >
          ابدأ اللعبة الآن
        </button>
      </div>
    );
  }

  // شاشة النهاية
  if (gameState === 'end') {
    const winner = ropePosition <= -WIN_SCORE ? "الفريق الأزرق" : "الفريق الأحمر";
    const winnerColor = ropePosition <= -WIN_SCORE ? "text-blue-600" : "text-red-600";
    
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100 font-sans text-center p-4">
        <h1 className="text-6xl font-bold mb-6">انتهت اللعبة!</h1>
        <h2 className={`text-5xl font-extrabold mb-10 ${winnerColor}`}>
          الفائز هو: {winner} 🎉
        </h2>
        <div className="flex gap-10 mb-10 text-2xl font-bold text-gray-700">
          <p>الأزرق: {scoreA}</p>
          <p>الأحمر: {scoreB}</p>
        </div>
        <button 
          onClick={startGame}
          className="px-10 py-4 bg-gray-800 hover:bg-gray-900 text-white text-2xl font-bold rounded-full shadow-lg transform transition hover:scale-105"
        >
          العب مرة أخرى
        </button>
      </div>
    );
  }

  // شاشة اللعب
  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen bg-gray-200 overflow-hidden font-sans">
      
      {/* منطقة الفريق الأزرق (اليسار) */}
      <div className="flex-1 flex flex-col bg-blue-50 border-r-4 border-gray-300 relative p-4 shadow-inner">
        <div className="flex justify-between items-center mb-6 bg-blue-500 text-white p-3 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold">الفريق الأزرق</h2>
          <span className="text-2xl font-black bg-white text-blue-600 px-4 py-1 rounded-lg">{scoreA}</span>
        </div>
        
        <div className={`flex-1 flex flex-col justify-center items-center transition-all ${wrongA ? 'opacity-50' : 'opacity-100'}`}>
          {wrongA ? (
            <div className="text-red-500 text-4xl font-bold animate-pulse mb-8">إجابة خاطئة! ❌</div>
          ) : (
            <>
              <div className="text-3xl font-bold text-center text-gray-800 mb-10 min-h-[100px] flex items-center justify-center px-4 bg-white rounded-2xl shadow-sm border-2 border-blue-200 w-full">
                {questionA?.q}
              </div>
              <div className="flex flex-col gap-4 w-full max-w-sm">
                {questionA?.options.map((opt, i) => (
                  <button 
                    key={i}
                    onClick={() => handleAnswerA(opt)}
                    className="w-full py-4 bg-blue-100 hover:bg-blue-200 text-blue-800 text-2xl font-bold rounded-xl border-2 border-blue-300 shadow-sm transform transition active:scale-95"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* منطقة شد الحبل (المنتصف) */}
      <div className="flex-1 min-h-[300px] relative bg-white flex flex-col items-center justify-center overflow-hidden border-y-8 md:border-y-0 border-gray-300">
        <h3 className="absolute top-4 text-xl font-black text-gray-400 tracking-widest z-10">TUG OF WAR</h3>
        
        {/* الخط الفاصل في المنتصف */}
        <div className="absolute top-0 bottom-0 left-1/2 w-1 border-l-4 border-dashed border-gray-400 opacity-50 z-0"></div>
        
        {/* الحبل واللاعبين */}
        <div className="relative w-full h-32 flex items-center">
          <div 
            className="absolute left-1/2 flex items-center transition-transform duration-300 ease-out z-10"
            style={{ transform: `translateX(calc(-50% + ${ropePosition * 5}vw))` }}
          >
            {/* لاعب الفريق الأزرق */}
            <div className="text-6xl drop-shadow-md transform -scale-x-100 z-20">🏃‍♂️</div>
            
            {/* الحبل */}
            <div className="h-4 w-64 bg-amber-700 mx-[-15px] border-y-2 border-amber-900 rounded-full shadow-md z-10 flex items-center justify-center">
               {/* العلامة الحمراء في منتصف الحبل */}
               <div className="h-6 w-3 bg-red-600 rounded-sm"></div>
            </div>
            
            {/* لاعب الفريق الأحمر */}
            <div className="text-6xl drop-shadow-md z-20">🏃‍♂️</div>
          </div>
        </div>

        {/* المؤشر السفلي */}
        <div className="absolute bottom-6 flex w-full px-10 justify-between text-gray-400 font-bold">
           <span>◀ الأزرق</span>
           <span>الأحمر ▶</span>
        </div>
      </div>

      {/* منطقة الفريق الأحمر (اليمين) */}
      <div className="flex-1 flex flex-col bg-red-50 border-l-4 border-gray-300 relative p-4 shadow-inner">
        <div className="flex justify-between items-center mb-6 bg-red-500 text-white p-3 rounded-xl shadow-md">
          <span className="text-2xl font-black bg-white text-red-600 px-4 py-1 rounded-lg">{scoreB}</span>
          <h2 className="text-2xl font-bold">الفريق الأحمر</h2>
        </div>
        
        <div className={`flex-1 flex flex-col justify-center items-center transition-all ${wrongB ? 'opacity-50' : 'opacity-100'}`}>
          {wrongB ? (
            <div className="text-red-500 text-4xl font-bold animate-pulse mb-8">إجابة خاطئة! ❌</div>
          ) : (
            <>
              <div className="text-3xl font-bold text-center text-gray-800 mb-10 min-h-[100px] flex items-center justify-center px-4 bg-white rounded-2xl shadow-sm border-2 border-red-200 w-full">
                {questionB?.q}
              </div>
              <div className="flex flex-col gap-4 w-full max-w-sm">
                {questionB?.options.map((opt, i) => (
                  <button 
                    key={i}
                    onClick={() => handleAnswerB(opt)}
                    className="w-full py-4 bg-red-100 hover:bg-red-200 text-red-800 text-2xl font-bold rounded-xl border-2 border-red-300 shadow-sm transform transition active:scale-95"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

    </div>
  );
}

```