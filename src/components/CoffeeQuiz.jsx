import React, { useState } from 'react';
import { ArrowRight, RotateCcw, HelpCircle } from 'lucide-react';

const QUIZ_QUESTIONS = [
  {
    question: 'Select your preferred flavor profile:',
    options: [
      { text: 'Fruity, bright, and floral notes', value: 'fruity' },
      { text: 'Rich, creamy, and decadent sweetness', value: 'sweet' },
      { text: 'Bold, dark, and intense cocoa undertones', value: 'bold' },
      { text: 'Unique, herbal, or aromatic spice blends', value: 'spiced' }
    ]
  },
  {
    question: 'How do you like your coffee prepared?',
    options: [
      { text: 'Hand-poured, slow-brewed, and light', value: 'pour' },
      { text: 'Steamed with smooth, velvety milk microfoam', value: 'milk' },
      { text: 'Chilled over ice, clean and refreshing', value: 'cold' },
      { text: 'A concentrated shot, pure and straight', value: 'espresso' }
    ]
  },
  {
    question: 'What is your current energy vibe?',
    options: [
      { text: 'Slow, relaxed, companion for a good book', value: 'slow' },
      { text: 'A delightful, comforting afternoon treat', value: 'treat' },
      { text: 'A powerful, clean morning wake-up call', value: 'power' },
      { text: 'Exotic, adventurous, and experimental', value: 'adventure' }
    ]
  }
];

const BREW_RESULTS = {
  v60: {
    name: 'V60 Ethiopian Pour Over',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80',
    desc: 'You appreciate clean, complex flavor notes. Our light-roasted Ethiopian beans, slowly brewed via V60, bring out delicate notes of jasmine, bergamot, and sweet blueberry.'
  },
  roseLatte: {
    name: 'Rose Gold Latte',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80',
    desc: 'You love cozy indulgence! Our signature espresso with organic rose water and steamed oat milk, topped with gold flakes, is a floral, sweet sanctuary in a cup.'
  },
  kyoto: {
    name: 'Kyoto-Style Cold Drip',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&q=80',
    desc: 'You prefer cold, crisp complexity. Slow-dripped drop-by-drop over 12 hours, this concentrated cold brew serves up thick notes of dark chocolate and dark cherry with zero bitterness.'
  },
  charcoal: {
    name: 'Activated Charcoal & Pistachio Latte',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80',
    desc: 'You are an adventurous explorer! This detoxifying charcoal blend with toasted pistachio syrup, espresso, and macadamia milk is beautifully dark, nutty, and completely unique.'
  }
};

export default function CoffeeQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const handleOptionSelect = (val) => {
    const nextAnswers = [...answers, val];
    setAnswers(nextAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate Result
      calculateResult(nextAnswers);
    }
  };

  const calculateResult = (finalAnswers) => {
    const [q1, q2, q3] = finalAnswers;
    
    // Simple rule-based recommendation
    if (q1 === 'fruity' || q3 === 'slow' || q2 === 'pour') {
      setResult('v60');
    } else if (q1 === 'sweet' || q2 === 'milk' || q3 === 'treat') {
      setResult('roseLatte');
    } else if (q1 === 'bold' || q2 === 'cold' || q2 === 'espresso') {
      setResult('kyoto');
    } else {
      setResult('charcoal');
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
  };

  const progressPercentage = ((currentStep) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section id="quiz" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="bg-glow" style={{ bottom: '20%', left: '5%' }}></div>
      
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-subtitle">Interactive Experience</span>
          <h2 className="section-title">Brew Matchmaker</h2>
          <p className="section-desc">
            Unsure what to order? Take our signature 30-second taste quiz to discover your perfect artisanal coffee match.
          </p>
        </div>

        <div className="quiz-box glass-panel reveal-scale delay-1">
          {!result ? (
            <div>
              {/* Progress Bar */}
              <div className="quiz-progress">
                <div 
                  className="quiz-progress-bar" 
                  style={{ width: `${progressPercentage || 5}%` }}
                ></div>
              </div>

              {/* Question */}
              <h3 className="quiz-question">
                {QUIZ_QUESTIONS[currentStep].question}
              </h3>

              {/* Options */}
              <div className="quiz-options">
                {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    className="quiz-option-btn"
                    onClick={() => handleOptionSelect(option.value)}
                  >
                    <span>{option.text}</span>
                    <span className="quiz-option-dot"></span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            // Quiz Result Card
            <div className="quiz-result">
              <span className="section-subtitle" style={{ fontSize: '12px' }}>Your Ideal Match</span>
              <h3 className="quiz-result-title">Sensory Perfect Fit!</h3>
              
              <img 
                src={BREW_RESULTS[result].image} 
                alt={BREW_RESULTS[result].name} 
                className="quiz-result-img"
              />
              
              <h4 className="quiz-result-brew">{BREW_RESULTS[result].name}</h4>
              <p className="quiz-result-desc">
                {BREW_RESULTS[result].desc}
              </p>

              <button className="btn btn-secondary" onClick={handleReset}>
                <RotateCcw size={16} style={{ marginRight: '8px' }} />
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
