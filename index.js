import React, { useState } from 'react';

export default function EcoKidsLevel1() {
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("Ayo bantu Hooty kelompokkan objek di bawah ini!");

  const handleDrop = (itemType) => {
    if (itemType === 'biotik') {
      setScore(score + 10);
      setFeedback("🎉 Benar! Tanaman adalah makhluk hidup (Biotik).");
    } else {
      setFeedback("❌ Ups, coba lagi ya! Batu bukan makhluk hidup.");
    }
  };

  return (
    <div style={{ backgroundColor: '#E8F5E9', padding: '20px', borderRadius: '15px', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
      <h2>🦉 Hooty: Level 1 - Kenali Lingkunganmu!</h2>
      <p style={{ fontSize: '18px', color: '#2E7D32' }}>{feedback}</p>
      <h3>Skor Bintang: ⭐ {score}</h3>
      
      <div style={{ margin: '20px 0' }}>
        <button 
          onClick={() => handleDrop('biotik')} 
          style={{ fontSize: '16px', padding: '12px 24px', margin: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>
          🌿 Tanaman (Pohon)
        </button>
        <button 
          onClick={() => handleDrop('abiotik')} 
          style={{ fontSize: '16px', padding: '12px 24px', margin: '10px', backgroundColor: '#FF9800', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>
          🪨 Batu Sungai
        </button>
      </div>
    </div>
  );
}