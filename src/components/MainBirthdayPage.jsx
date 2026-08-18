import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import confetti from 'canvas-confetti';
import { 
  Heart, Music, Sparkles, X, Play, Pause, SkipForward, SkipBack, 
  Volume2, VolumeX, ChevronDown, Camera, Image as ImageIcon
} from 'lucide-react';
import GinghamBirthdayCard from './GinghamBirthdayCard';

/* ====== LETTER TYPEWRITER SUB-COMPONENT ====== */
function LetterTypewriter() {
  const letterRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);

  const letterLines = [
    { text: "Haii Ayuu 🤍", style: "greeting" },
    { text: "", style: "spacer" },
    { text: "Aku mau kamu balik lagi kek dulu...", style: "body" },
    { text: "Maafin aku yang telah menyakiti mu.", style: "body" },
    { text: "", style: "spacer" },
    { text: "Maaf ya kalo semisal aku banyak salah kemaren itu, karena aku gatau bakalan kek gitu...", style: "body" },
    { text: "", style: "spacer" },
    { text: "Plis balik lagi ke aku...", style: "body" },
    { text: "", style: "spacer" },
    { text: "I love always ayuu 🫶🏻🫶🏻🤍🤍💗💗🙆🏻‍♂️🙆🏻‍♂️", style: "ps" },
  ];

  // Trigger typewriter when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.25 }
    );
    if (letterRef.current) observer.observe(letterRef.current);
    return () => observer.disconnect();
  }, [started]);

  // Typewriter engine
  useEffect(() => {
    if (!started) return;
    if (currentLine >= letterLines.length) return;

    const line = letterLines[currentLine];

    // Spacer lines — skip immediately
    if (line.style === "spacer") {
      setDisplayedLines(prev => [...prev, { text: "", style: "spacer" }]);
      setTimeout(() => {
        setCurrentLine(prev => prev + 1);
        setCurrentChar(0);
      }, 150);
      return;
    }

    if (currentChar <= line.text.length) {
      const timer = setTimeout(() => {
        const partial = line.text.slice(0, currentChar);
        
        setDisplayedLines(prev => {
          const copy = [...prev];
          const lastIdx = copy.length - 1;
          if (lastIdx >= 0 && copy[lastIdx].style === line.style && copy[lastIdx]._lineIdx === currentLine) {
            copy[lastIdx] = { text: partial, style: line.style, _lineIdx: currentLine };
          } else {
            copy.push({ text: partial, style: line.style, _lineIdx: currentLine });
          }
          return copy;
        });

        setCurrentChar(prev => prev + 1);
      }, 25);

      return () => clearTimeout(timer);
    } else {
      setTimeout(() => {
        setCurrentLine(prev => prev + 1);
        setCurrentChar(0);
      }, 280);
    }
  }, [started, currentLine, currentChar]);

  const isTyping = currentLine < letterLines.length;

  const getLineStyle = (style) => {
    switch (style) {
      case 'greeting':
        return { fontWeight: '600', marginBottom: '6px', fontSize: '1.15rem', color: '#38bdf8', fontFamily: 'var(--font-display)' };
      case 'ps':
        return { marginTop: '8px', marginBottom: '0', fontStyle: 'italic', color: '#38bdf8', fontWeight: '600', fontSize: '0.98rem' };
      case 'spacer':
        return { height: '10px' };
      default:
        return { marginBottom: '6px', fontSize: '0.94rem' };
    }
  };

  return (
    <div
      ref={letterRef}
      style={{
        background: 'linear-gradient(165deg, rgba(10, 30, 63, 0.85) 0%, rgba(4, 16, 38, 0.92) 100%)',
        borderRadius: '28px',
        border: '1.5px solid rgba(96, 165, 250, 0.35)',
        padding: '28px 20px 24px',
        position: 'relative',
        boxShadow: '0 18px 40px rgba(0,0,0,0.7), inset 0 0 20px rgba(0, 210, 255, 0.1)',
        marginBottom: '36px',
      }}
    >
      {/* Floating Decorative Elements */}
      <div style={{ position: 'absolute', top: '12px', left: '16px', fontSize: '1.4rem', filter: 'drop-shadow(0 0 6px #00d2ff)' }}>💙</div>
      <div style={{ position: 'absolute', top: '12px', right: '16px', fontSize: '1.4rem', filter: 'drop-shadow(0 0 6px #38bdf8)' }}>✨</div>
      <div style={{ position: 'absolute', bottom: '16px', left: '16px', fontSize: '1.3rem', filter: 'drop-shadow(0 0 6px #60a5fa)' }}>🔹</div>

      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <p style={{ fontSize: '0.75rem', letterSpacing: '1.5px', color: '#38bdf8', fontWeight: '600', marginBottom: '4px' }}>
          — FROM MY HEART —
        </p>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', marginBottom: '4px' }}>
          A Letter For You
        </h3>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 14px',
            background: 'rgba(0, 210, 255, 0.15)',
            border: '1px solid rgba(96, 165, 250, 0.3)',
            borderRadius: '16px',
            fontSize: '0.78rem',
            color: '#e0f2fe',
            marginTop: '4px',
          }}
        >
          <span>💙</span>
          <span>Specially for Ayu</span>
          <span>💙</span>
        </div>
      </div>

      {/* Typewriter Letter Content */}
      <div style={{ fontSize: '0.92rem', lineHeight: '1.7', color: '#e0f2fe', position: 'relative', zIndex: 2, minHeight: '180px' }}>
        {displayedLines.map((line, i) => (
          <div key={i} style={getLineStyle(line.style)}>
            {line.text}
            {i === displayedLines.length - 1 && isTyping && line.style !== 'spacer' && (
              <span
                style={{
                  display: 'inline-block',
                  width: '2px',
                  height: '14px',
                  backgroundColor: '#00d2ff',
                  marginLeft: '3px',
                  verticalAlign: 'middle',
                  boxShadow: '0 0 8px #00d2ff',
                  animation: 'pulseGlow 0.6s infinite alternate',
                }}
              />
            )}
          </div>
        ))}

        {!isTyping && displayedLines.length > 0 && (
          <div
            style={{
              marginTop: '20px',
              textAlign: 'right',
              fontWeight: '600',
              color: '#38bdf8',
              fontSize: '0.95rem',
              opacity: 0,
              animation: 'fadeInUp 0.8s forwards 0.3s',
            }}
          >
            <span style={{ color: '#60a5fa', fontSize: '0.85rem' }}>With all my love and sincerity,</span><br />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#38bdf8', textShadow: '0 0 10px rgba(56,189,248,0.5)' }}>Always You 🤍</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ====== MEMORY & PHOTO GALLERY SECTION (AYU 1 & AYU 2 ONLY) ====== */
function SweetMomentsGallery() {
  const [activePhoto, setActivePhoto] = useState(0);

  const photos = [
    {
      id: 1,
      src: '/ayu1.jpeg',
      tag: 'Ayu Photo 1 🤍',
      title: 'Senyuman yang Selalu Dirindukan',
      desc: 'Senyum manismu selalu jadi hal yang paling bikin hariku tenang dan hangat.'
    },
    {
      id: 2,
      src: '/ayu2.jpeg',
      tag: 'Ayu Photo 2 💙',
      title: 'Sosok yang Selalu Berharga',
      desc: 'Rasa nyaman dan ketulusan yang gak pernah bisa aku temuin di tempat lain.'
    }
  ];

  return (
    <div
      style={{
        background: 'rgba(10, 30, 63, 0.75)',
        backdropFilter: 'blur(16px)',
        borderRadius: '28px',
        border: '1.5px solid rgba(0, 210, 255, 0.4)',
        padding: '24px 14px',
        textAlign: 'center',
        boxShadow: '0 12px 35px rgba(0,0,0,0.6), 0 0 20px rgba(0, 210, 255, 0.15)',
        marginBottom: '36px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <p style={{ fontSize: '0.75rem', letterSpacing: '1.5px', color: '#38bdf8', fontWeight: '600', marginBottom: '4px' }}>
        — SWEET MEMORIES —
      </p>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '4px' }}>
        Moments of Ayu 📸🤍
      </h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
        Setiap detik dan senyumanmu selalu berarti ✨
      </p>

      {/* Main Active Photo Display */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '320px',
          height: '290px',
          margin: '0 auto 16px',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '2px solid rgba(96, 165, 250, 0.5)',
          boxShadow: '0 12px 30px rgba(0,0,0,0.7), 0 0 25px rgba(0, 210, 255, 0.35)',
        }}
      >
        <img
          src={photos[activePhoto].src}
          alt={photos[activePhoto].title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
          }}
        />

        {/* Gradient Overlay for Text */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(3, 12, 27, 0.92) 0%, rgba(3, 12, 27, 0.2) 60%, transparent 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '16px 14px',
            textAlign: 'left',
          }}
        >
          <span
            style={{
              fontSize: '0.72rem',
              color: '#38bdf8',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '2px',
            }}
          >
            {photos[activePhoto].tag}
          </span>
          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              color: '#ffffff',
              marginBottom: '4px',
            }}
          >
            {photos[activePhoto].title}
          </h4>
          <p style={{ fontSize: '0.8rem', color: '#e0f2fe', opacity: 0.9, lineHeight: '1.4' }}>
            {photos[activePhoto].desc}
          </p>
        </div>
      </div>

      {/* Thumbnails Row for Ayu 1 and Ayu 2 */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
        {photos.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setActivePhoto(idx)}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '16px',
              overflow: 'hidden',
              cursor: 'pointer',
              border: activePhoto === idx ? '2.5px solid #00d2ff' : '1.5px solid rgba(96, 165, 250, 0.3)',
              boxShadow: activePhoto === idx ? '0 0 16px rgba(0, 210, 255, 0.6)' : 'none',
              transform: activePhoto === idx ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.25s ease',
              position: 'relative',
            }}
          >
            <img
              src={item.src}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                insetInline: 0,
                background: 'rgba(3, 12, 27, 0.75)',
                fontSize: '0.65rem',
                color: '#e0f2fe',
                fontWeight: '600',
                padding: '2px 0',
              }}
            >
              Foto {idx + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====== INTERACTIVE BALIKAN DECISION SECTION ====== */
function InteractiveConfessionSection() {
  const sectionRef = useRef(null);
  const noBtnRef = useRef(null);
  const cardRef = useRef(null);
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);

  const noPhrases = [
    "Nggak mau 🙈",
    "Eits, gak bisa di-klik 😜",
    "Yakin nih nolak? 🥺",
    "Coba tombol biru 💙",
    "Tombol ini rusak 🤭",
    "Plis balikan dong Ayuu 🥺",
    "Hati kamu bilang iya kan? 🤍",
    "Gak ada pilihan no 😜"
  ];

  const handleAccept = () => {
    setAccepted(true);

    // Multi-stage confetti celebration
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#00d2ff', '#38bdf8', '#0066ff', '#ffffff', '#60a5fa', '#ff69b4'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#38bdf8', '#00d2ff', '#ffffff'],
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#38bdf8', '#00d2ff', '#ffffff'],
      });
    }, 250);

    if (cardRef.current) {
      gsap.fromTo(cardRef.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.8)' }
      );
    }
  };

  const handleDodgeNo = () => {
    setNoCount(prev => prev + 1);
    if (!noBtnRef.current) return;

    const randomX = (Math.random() - 0.5) * 140;
    const randomY = (Math.random() - 0.5) * 80;

    gsap.to(noBtnRef.current, {
      x: randomX,
      y: randomY,
      duration: 0.22,
      ease: 'power2.out',
    });
  };

  return (
    <div
      ref={sectionRef}
      style={{
        background: 'linear-gradient(165deg, rgba(10, 30, 63, 0.9) 0%, rgba(3, 15, 38, 0.95) 100%)',
        borderRadius: '28px',
        border: '1.5px solid rgba(0, 210, 255, 0.45)',
        padding: '28px 18px',
        textAlign: 'center',
        boxShadow: '0 15px 40px rgba(0,0,0,0.8), 0 0 25px rgba(0, 210, 255, 0.25)',
        marginBottom: '36px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glowing Ambient Background */}
      <div
        style={{
          position: 'absolute',
          top: '-30px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,210,255,0.3) 0%, transparent 70%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }}
      />

      <p style={{ fontSize: '0.75rem', letterSpacing: '1.5px', color: '#38bdf8', fontWeight: '600', marginBottom: '6px' }}>
        — THE BIG QUESTION —
      </p>

      <h3
        className="neon-text"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.65rem',
          lineHeight: '1.3',
          marginBottom: '8px',
        }}
      >
        Ayu, maukah kamu balik lagi ke aku? 💙
      </h3>

      <p style={{ fontSize: '0.85rem', color: '#e0f2fe', opacity: 0.9, marginBottom: '24px' }}>
        Semua ini tulus dari lubuk hatiku yang paling dalam... ✨
      </p>

      {!accepted ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            minHeight: '70px',
            position: 'relative',
          }}
        >
          {/* YES Button */}
          <button
            onClick={handleAccept}
            style={{
              background: 'linear-gradient(135deg, #00d2ff 0%, #38bdf8 50%, #0066ff 100%)',
              color: '#ffffff',
              border: '1.5px solid rgba(255, 255, 255, 0.8)',
              padding: '13px 28px',
              borderRadius: '30px',
              fontSize: '0.98rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 0 25px #00d2ff, 0 0 45px rgba(0, 210, 255, 0.5)',
              transform: 'scale(1)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              zIndex: 5,
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Sparkles size={18} />
            <span>IYA, MAU BALIKAN! 💙</span>
          </button>

          {/* Playful Dodging NO Button */}
          <button
            ref={noBtnRef}
            onMouseEnter={handleDodgeNo}
            onTouchStart={handleDodgeNo}
            onClick={handleDodgeNo}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(96, 165, 250, 0.3)',
              color: '#93c5fd',
              padding: '12px 20px',
              borderRadius: '30px',
              fontSize: '0.88rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.2s ease',
              userSelect: 'none',
              zIndex: 4,
            }}
          >
            {noPhrases[noCount % noPhrases.length]}
          </button>
        </div>
      ) : (
        /* Accepted Joyful Card */
        <div
          ref={cardRef}
          style={{
            padding: '20px 16px',
            background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.2) 0%, rgba(10, 30, 63, 0.95) 100%)',
            borderRadius: '20px',
            border: '2px solid #38bdf8',
            boxShadow: '0 0 30px rgba(0, 210, 255, 0.5)',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            🎉💙✨
          </div>
          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              color: '#38bdf8',
              marginBottom: '8px',
            }}
          >
            Yaaay! Makasih banyak, Ayuu! 🥹💙
          </h4>
          <p
            style={{
              fontSize: '0.92rem',
              lineHeight: '1.6',
              color: '#f0f9ff',
              fontWeight: '500',
            }}
          >
            Makasih udah mau ngasih kesempatan lagi. Aku janji bakal jaga kamu lebih baik, dengerin kamu, dan gak akan ngulangin kesalahan yang sama. I love you always, Ayuu! 🤍✨
          </p>
        </div>
      )}
    </div>
  );
}

/* ====== REASONS WHY I WANT YOU BACK ====== */
function ReasonsWhySection({ onSelectReason }) {
  const reasons = [
    {
      id: 1,
      icon: "🤍",
      tag: "Kenyamanan Tulus",
      title: "Kenyamanan yang Tak Tergantikan",
      desc: "Gak ada orang lain yang bisa bikin aku ngerasa senyaman dan sebahagia saat bareng kamu, Ayu. It feels so safe and natural.",
      gradient: "linear-gradient(135deg, rgba(0, 210, 255, 0.25) 0%, rgba(10, 30, 63, 0.8) 100%)"
    },
    {
      id: 2,
      icon: "✨",
      tag: "Memori Berharga",
      title: "Semua Kenangan Indah Kita",
      desc: "Setiap momen manis, obrolan seru, dan tawa yang pernah kita lewatin bareng selalu jadi hal yang paling berharga di hidupku.",
      gradient: "linear-gradient(135deg, rgba(56, 189, 248, 0.25) 0%, rgba(10, 30, 63, 0.8) 100%)"
    },
    {
      id: 3,
      icon: "🌸",
      tag: "Senyuman Manis",
      title: "Tulusnya Perhatian & Senyumanmu",
      desc: "Senyum manismu dan caramu peduli selalu berhasil bikin hariku yang capek jadi jauh lebih cerah dan tenang.",
      gradient: "linear-gradient(135deg, rgba(96, 165, 250, 0.25) 0%, rgba(10, 30, 63, 0.8) 100%)"
    },
    {
      id: 4,
      icon: "💫",
      tag: "Rasa yang Utuh",
      title: "Rasa Sayang yang Gak Pernah Pudar",
      desc: "Meskipun kemarin ada salah dan salah paham, perasaanku ke kamu selalu utuh, tulus, dan gak pernah berkurang sedikitpun.",
      gradient: "linear-gradient(135deg, rgba(0, 210, 255, 0.25) 0%, rgba(10, 30, 63, 0.8) 100%)"
    },
    {
      id: 5,
      icon: "🤝",
      tag: "Janji Dari Hati",
      title: "Ingin Selalu Ada & Menjagamu",
      desc: "Aku pengen terus belajar jadi seseorang yang lebih baik lagi buat kamu, nemenin hari-harimu, dan bikin kamu bahagia lagi.",
      gradient: "linear-gradient(135deg, rgba(56, 189, 248, 0.25) 0%, rgba(10, 30, 63, 0.8) 100%)"
    },
  ];

  return (
    <div style={{ textAlign: 'center', marginBottom: '36px' }}>
      <p style={{ fontSize: '0.75rem', letterSpacing: '1.5px', color: '#38bdf8', fontWeight: '600', marginBottom: '4px' }}>
        — WHY I CHOOSE YOU —
      </p>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '4px' }}>
        Kenapa Aku Mau Balikan Sama Kamu 💙
      </h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
        A few sincere reasons why you will always be the one for me ✨
      </p>

      {/* Interactive Reason Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'center' }}>
        {reasons.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => onSelectReason(item)}
            style={{
              width: '100%',
              maxWidth: '360px',
              background: item.gradient,
              border: '1.5px solid rgba(96, 165, 250, 0.35)',
              borderRadius: '20px',
              padding: '18px 16px',
              textAlign: 'left',
              boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
              cursor: 'pointer',
              position: 'relative',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.borderColor = '#00d2ff';
              e.currentTarget.style.boxShadow = '0 14px 30px rgba(0, 210, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.35)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.5)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    color: '#38bdf8',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontWeight: '700',
                  }}
                >
                  #{idx + 1} · {item.tag}
                </span>
              </div>
              <Sparkles size={14} color="#38bdf8" />
            </div>

            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.08rem',
                color: '#ffffff',
                marginBottom: '6px',
              }}
            >
              {item.title}
            </h4>

            <p
              style={{
                fontSize: '0.85rem',
                lineHeight: '1.5',
                color: '#e0f2fe',
                opacity: 0.9,
              }}
            >
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====== ELEGANT FAREWELL SECTION SUB-COMPONENT ====== */
function FarewellSection({ onOpenCelebration }) {
  const farewellRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
          const tl = gsap.timeline({ defaults: { ease: 'back.out(1.5)', duration: 0.7 } });

          tl.fromTo('.farewell-eyebrow',
            { opacity: 0, y: -15, scale: 0.85 },
            { opacity: 1, y: 0, scale: 1, duration: 0.5 }
          )
          .fromTo('.farewell-title',
            { opacity: 0, y: 30, filter: 'blur(8px)', scale: 0.9 },
            { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1, duration: 0.8 },
            '-=0.3'
          )
          .fromTo('.farewell-message',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
            '-=0.4'
          )
          .fromTo('.farewell-blossom',
            { opacity: 0, scale: 0.3, rotate: -45 },
            { opacity: 1, scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)' },
            '-=0.3'
          )
          .fromTo('.farewell-closing',
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
            '-=0.3'
          )
          .fromTo('.farewell-btn',
            { opacity: 0, scale: 0.6, y: 25 },
            { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: 'back.out(1.8)' },
            '-=0.2'
          );
        }
      },
      { threshold: 0.1 }
    );

    if (farewellRef.current) observer.observe(farewellRef.current);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <div
      ref={farewellRef}
      style={{
        textAlign: 'center',
        marginTop: '10px',
        paddingTop: '20px',
        paddingBottom: '50px',
        position: 'relative',
      }}
    >
      {/* Floating decorative sparkles */}
      <div style={{ position: 'absolute', top: '8%', left: '10%', fontSize: '1rem', opacity: 0.5, filter: 'drop-shadow(0 0 6px #00d2ff)' }}>💙</div>
      <div style={{ position: 'absolute', top: '5%', right: '12%', fontSize: '0.9rem', opacity: 0.4, filter: 'drop-shadow(0 0 6px #38bdf8)' }}>✨</div>
      <div style={{ position: 'absolute', bottom: '20%', left: '6%', fontSize: '0.8rem', opacity: 0.35, filter: 'drop-shadow(0 0 6px #00d2ff)' }}>🔹</div>
      <div style={{ position: 'absolute', bottom: '15%', right: '8%', fontSize: '0.85rem', opacity: 0.4, filter: 'drop-shadow(0 0 6px #38bdf8)' }}>💙</div>

      {/* Eyebrow */}
      <p
        className="farewell-eyebrow"
        style={{
          fontSize: '0.85rem',
          color: '#38bdf8',
          marginBottom: '18px',
          letterSpacing: '0.5px',
        }}
      >
        💙 From me to you 💙
      </p>

      {/* Main Title */}
      <h2
        className="farewell-title"
        style={{
          fontFamily: "'Playfair Display', 'Cinzel', serif",
          fontSize: '1.95rem',
          lineHeight: '1.25',
          color: '#fff',
          textShadow: '0 0 15px rgba(0, 210, 255, 0.5), 0 0 30px rgba(0, 210, 255, 0.3)',
          marginBottom: '24px',
          fontWeight: '600',
        }}
      >
        Thank you for<br />
        <span
          style={{
            fontStyle: 'italic',
            color: '#38bdf8',
            textShadow: '0 0 20px rgba(56, 189, 248, 0.6), 0 0 40px rgba(0, 210, 255, 0.4)',
          }}
        >
          bringing such sweet warmth
        </span>
        <br />
        into my life, Ayu
      </h2>

      {/* Message Paragraph */}
      <p
        className="farewell-message"
        style={{
          fontSize: '0.88rem',
          lineHeight: '1.7',
          color: 'rgba(224, 242, 254, 0.85)',
          maxWidth: '320px',
          margin: '0 auto 24px',
          fontWeight: '400',
        }}
      >
        Apapun yang terjadi, aku selalu bersyukur pernah punya kamu di hidupku. Semoga harimu selalu dipenuhi dengan kebahagiaan, kedamaian, dan senyuman tulus, Ayuu 🤍.
      </p>

      {/* Center Flower Bucket PNG Ornament */}
      <div
        className="farewell-blossom"
        style={{
          marginBottom: '20px',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <img
          src="/bucket bunga 2 no bg.png"
          alt="Flower Bucket"
          style={{
            width: '85px',
            height: 'auto',
            filter: 'drop-shadow(0 0 16px #00d2ff) drop-shadow(0 0 30px #38bdf8)',
          }}
        />
      </div>

      {/* Closing Line */}
      <p
        className="farewell-closing"
        style={{
          fontFamily: "'Playfair Display', 'Cinzel', serif",
          fontStyle: 'italic',
          fontSize: '0.92rem',
          color: 'rgba(224, 242, 254, 0.7)',
          letterSpacing: '0.3px',
          marginBottom: '28px',
        }}
      >
        — Sincere feelings never fade 💙 —
      </p>

      {/* Celebration Button */}
      <button
        className="farewell-btn"
        onClick={onOpenCelebration}
        style={{
          background: 'linear-gradient(135deg, #00d2ff 0%, #38bdf8 100%)',
          color: '#fff',
          border: 'none',
          padding: '13px 30px',
          borderRadius: '30px',
          fontSize: '0.95rem',
          fontWeight: '700',
          cursor: 'pointer',
          boxShadow: '0 0 25px var(--neon-pink), 0 0 50px rgba(0, 210, 255, 0.3)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.boxShadow = '0 0 35px var(--neon-pink-light), 0 0 60px var(--neon-pink)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 0 25px var(--neon-pink), 0 0 50px rgba(0, 210, 255, 0.3)';
        }}
      >
        <Sparkles size={18} /> A Sweet Hug For Ayu 💕
      </button>
    </div>
  );
}

/* ====== MAIN PAGE COMPONENT ====== */
export default function MainBirthdayPage() {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const happyRef = useRef(null);
  const birthdayRef = useRef(null);
  const agaaRef = useRef(null);
  const eyebrowRef = useRef(null);
  const dateRef = useRef(null);
  
  // Typewriter effect state
  const fullRomanticText = "Scroll down slowly ya, ada sesuatu yang pengen aku share ke kamu dari hati yang terdalam 🥹🤍";
  const [typedText, setTypedText] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    window.scrollTo(0, 0);

    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullRomanticText.length) {
        setTypedText(fullRomanticText.slice(0, index));
        index++;
      } else {
        setIsTypingDone(true);
        clearInterval(timer);
      }
    }, 55);

    // Auto-play music automatically when unlocked
    const autoPlayTimer = setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => console.log('Autoplay deferred:', err));
      }
    }, 300);

    return () => {
      clearInterval(timer);
      clearTimeout(autoPlayTimer);
    };
  }, []);

  // 1. Audio Player State (Romantic Playlist)
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [audioProgress, setAudioProgress] = useState(0);
  const audioRef = useRef(null);
  const vinylRef = useRef(null);

  const playlist = [
    { 
      id: 1, 
      title: 'Untukku', 
      artist: 'Chrisye', 
      duration: '4:20', 
      src: '/Untukku_spotdown.org.mp3' 
    },
    { 
      id: 2, 
      title: 'Give Me Your Forever', 
      artist: 'Zack Tabudlo', 
      duration: '4:04', 
      src: '/Give Me Your Forever_spotdown.org.mp3' 
    },
    { 
      id: 3, 
      title: 'Last Night on Earth', 
      artist: 'Green Day', 
      duration: '3:57', 
      src: '/Last Night on Earth_spotdown.org.mp3' 
    },
    { 
      id: 4, 
      title: 'Suara Hati Seorang Kekasih', 
      artist: 'Romantic Nostalgia', 
      duration: '3:45', 
      src: '/Suara Hati Seorang Kekasih_spotdown.org.mp3' 
    },
  ];

  // 2. Bouquet Flowers Compliment Messages State
  const [activeFlower, setActiveFlower] = useState('sakura');
  const flowerCompliments = {
    rose: {
      name: "Mawar",
      icon: "🌹",
      color: "#38bdf8",
      text: "Ayu, sama seperti mawar yang indah, kehadiranmu selalu punya tempat paling istimewa dan hangat di hatiku."
    },
    tulip: {
      name: "Tulip",
      icon: "🌷",
      color: "#60a5fa",
      text: "Simpel tapi begitu memikat. Aku selalu rindu perhatian-perhatian kecil dan ketulusanmu yang luar biasa."
    },
    sakura: {
      name: "Sakura",
      icon: "🌸",
      color: "#93c5fd",
      text: "Sejak pertama kenal, senyum dan caramu ngobrol always effortlessly make my day feel calmer and happier."
    },
    sunflower: {
      name: "Sunflower",
      icon: "🌻",
      color: "#38bdf8",
      text: "Kamu membawa energi positif yang cerah di hidupku. Selalu ada alasan buat tersenyum tiap ngobrol bareng kamu."
    },
    daisy: {
      name: "Daisy",
      icon: "🌼",
      color: "#00d2ff",
      text: "Everything feels effortless and genuine when I'm with you. Terima kasih udah selalu jadi sosok yang tulus, Ayu."
    }
  };

  // 3. Selected Reason Modal State
  const [selectedReason, setSelectedReason] = useState(null);

  // 4. Jar of Notes State
  const jarRef = useRef(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const jarNotes = [
    "Ayu, makasih ya udah pernah hadir dan ngasih warna paling indah di hidupku. Aku bener-bener rindu kamu. 💙",
    "Aku minta maaf setulus-tulusnya atas kekhilafan kemarin. I promise to cherish and protect your heart better. 🤍",
    "Senyum kamu itu hal terindah yang selalu pengen aku liat setiap hari. Don't lose that beautiful smile, Ayuu. ✨",
    "Setiap detik bersamamu selalu berarti. Semoga kita bisa ngerajut cerita indah lagi bareng-bareng yaa. 💙"
  ];

  // 5. Celebration Modal State
  const [showCelebrationModal, setShowCelebrationModal] = useState(false);

  // GSAP Animations
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(eyebrowRef.current,
      { opacity: 0, y: -20, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8 }
    )
    .fromTo(happyRef.current,
      { opacity: 0, y: 35, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 },
      '-=0.5'
    )
    .fromTo(birthdayRef.current,
      { opacity: 0, scale: 0.85, filter: 'blur(10px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'back.out(1.5)' },
      '-=0.6'
    )
    .fromTo(agaaRef.current,
      { opacity: 0, y: 35, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 },
      '-=0.6'
    )
    .fromTo(dateRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.3'
    );

    const flowers = gsap.utils.toArray('.floating-hero-flower');
    flowers.forEach((flower, i) => {
      gsap.to(flower, {
        y: i % 2 === 0 ? -16 : 16,
        rotation: i % 2 === 0 ? 25 : -25,
        scale: 1.15,
        duration: 2.5 + i * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.2,
      });
    });

    gsap.to(birthdayRef.current, {
      filter: 'drop-shadow(0 0 25px #00d2ff) drop-shadow(0 0 45px #38bdf8)',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    gsap.to('.hero-scroll-indicator', {
      y: 8,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    if (isPlaying) {
      gsap.to(vinylRef.current, {
        rotation: 360,
        duration: 4,
        repeat: -1,
        ease: 'none',
      });
    } else {
      gsap.killTweensOf(vinylRef.current);
    }
  }, { scope: containerRef, dependencies: [isPlaying] });

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const playSpecificTrack = (index) => {
    setCurrentTrack(index);
    setIsPlaying(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }, 50);
  };

  const handleFlowerSelect = (key) => {
    setActiveFlower(key);

    gsap.fromTo(`.flower-node-${key}`,
      { scale: 0.8, rotate: -15 },
      { scale: 1.25, rotate: 0, duration: 0.4, ease: 'back.out(2)' }
    );

    gsap.fromTo('.compliment-toast-box',
      { opacity: 0, y: 15, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' }
    );
  };

  const handleShakeJar = () => {
    if (!jarRef.current) return;

    setSelectedNote(null);
    const tl = gsap.timeline();

    tl.to(jarRef.current, {
      rotation: -22,
      scale: 1.18,
      y: -10,
      duration: 0.09,
      ease: 'power1.out',
    })
    .to(jarRef.current, {
      rotation: 22,
      y: -12,
      duration: 0.09,
      ease: 'power1.inOut',
    })
    .to(jarRef.current, {
      rotation: -16,
      y: -8,
      duration: 0.09,
      ease: 'power1.inOut',
    })
    .to(jarRef.current, {
      rotation: 16,
      y: -6,
      duration: 0.09,
      ease: 'power1.inOut',
    })
    .to(jarRef.current, {
      rotation: 0,
      scale: 1,
      y: 0,
      duration: 0.15,
      ease: 'back.out(2)',
      onComplete: () => {
        const randomNote = jarNotes[Math.floor(Math.random() * jarNotes.length)];
        setSelectedNote(randomNote);

        requestAnimationFrame(() => {
          gsap.fromTo('.note-popup',
            { 
              opacity: 0, 
              scale: 0.2, 
              y: 50,
              rotation: -15,
              filter: 'blur(8px)',
            },
            { 
              opacity: 1, 
              scale: 1, 
              y: 0, 
              rotation: 0, 
              filter: 'blur(0px)',
              duration: 0.65, 
              ease: 'back.out(1.8)',
            }
          );
        });
      }
    });
  };

  const handleOpenCelebrationModal = () => {
    setShowCelebrationModal(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#00d2ff', '#38bdf8', '#0066ff', '#ffffff', '#60a5fa'],
    });
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        flexShrink: 0,
        padding: '24px 16px 80px',
        color: '#fff',
        position: 'relative',
      }}
    >
      {/* Hidden Audio Tag */}
      <audio
        ref={audioRef}
        src={playlist[currentTrack].src}
        onTimeUpdate={() => {
          if (audioRef.current) {
            const pct = (audioRef.current.currentTime / audioRef.current.duration) * 100;
            setAudioProgress(pct || 0);
          }
        }}
      />

      {/* Floating Audio Quick Toggle Button */}
      <button
        onClick={togglePlay}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 90,
          width: '46px',
          height: '46px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #00d2ff 0%, #0066ff 100%)',
          border: '1.5px solid rgba(255,255,255,0.7)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px #00d2ff, 0 4px 12px rgba(0,0,0,0.4)',
          cursor: 'pointer',
        }}
      >
        {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>

      {/* SECTION 1: HERO HEADER WITH TYPEWRITER EFFECT */}
      <div
        ref={heroRef}
        style={{
          minHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          padding: '30px 0 10px',
          marginBottom: '36px',
        }}
      >
        {/* Cute Mascot Sticker floating in Hero */}
        <img
          src="/lucu1 no bg.png"
          alt="Cute Mascot"
          style={{
            position: 'absolute',
            top: '2%',
            right: '4%',
            width: '65px',
            height: 'auto',
            filter: 'drop-shadow(0 0 12px #38bdf8)',
            animation: 'pulseGlow 2.5s infinite ease-in-out',
            pointerEvents: 'none',
          }}
        />

        {/* Decorative Flower PNG in Hero Left */}
        <img
          src="/bunga no bg 2.png"
          alt="Decorative Flower"
          style={{
            position: 'absolute',
            top: '40%',
            left: '2%',
            width: '45px',
            height: 'auto',
            filter: 'drop-shadow(0 0 10px #00d2ff)',
            opacity: 0.85,
            pointerEvents: 'none',
          }}
        />
        {/* Animated Floating Flowers around Hero */}
        <div className="floating-hero-flower" style={{ position: 'absolute', top: '4%', left: '8%', fontSize: '1.6rem', filter: 'drop-shadow(0 0 8px #00d2ff)' }}>💙</div>
        <div className="floating-hero-flower" style={{ position: 'absolute', top: '12%', right: '8%', fontSize: '1.8rem', filter: 'drop-shadow(0 0 8px #38bdf8)' }}>✨</div>
        <div className="floating-hero-flower" style={{ position: 'absolute', top: '45%', left: '4%', fontSize: '1.5rem', filter: 'drop-shadow(0 0 8px #00d2ff)' }}>🔹</div>
        <div className="floating-hero-flower" style={{ position: 'absolute', top: '48%', right: '6%', fontSize: '1.7rem', filter: 'drop-shadow(0 0 8px #38bdf8)' }}>💙</div>

        {/* Ambient Glowing Aura */}
        <div
          style={{
            position: 'absolute',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 210, 255, 0.4) 0%, transparent 70%)',
            filter: 'blur(35px)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Eyebrow Tag */}
        <div
          ref={eyebrowRef}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.82rem',
            color: '#7dd3fc',
            marginBottom: '20px',
            letterSpacing: '0.5px',
            textShadow: '0 0 8px rgba(0, 210, 255, 0.6)',
            padding: '0 8px',
          }}
        >
          <span>🤍</span>
          <span style={{ fontFamily: 'var(--font-body)', fontWeight: '500' }}>Something sincere from my heart</span>
          <span>🤍</span>
        </div>

        {/* Title: A Special Note For Ayu */}
        <div
          style={{
            fontFamily: 'var(--font-display)',
            lineHeight: '1.15',
            marginBottom: '16px',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div
            ref={happyRef}
            style={{
              fontSize: '2.4rem',
              fontWeight: '600',
              color: '#ffffff',
              letterSpacing: '0.5px',
              textShadow: '0 0 20px rgba(255, 255, 255, 0.6)',
            }}
          >
            A Special Note For,
          </div>
          <div
            ref={birthdayRef}
            style={{
              fontSize: '2.8rem',
              fontStyle: 'italic',
              fontWeight: '600',
              background: 'linear-gradient(135deg, #7dd3fc 0%, #38bdf8 50%, #00d2ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 15px rgba(0, 210, 255, 0.8))',
              margin: '6px 0',
              letterSpacing: '0.5px',
            }}
          >
            My Favorite Person 🤍
          </div>
          <div
            ref={agaaRef}
            style={{
              fontSize: '3.6rem',
              fontWeight: '700',
              color: '#ffffff',
              letterSpacing: '1.5px',
              textShadow: '0 0 25px rgba(0, 210, 255, 0.8), 0 0 45px rgba(56, 189, 248, 0.5)',
            }}
          >
            Ayu
          </div>
        </div>

        {/* Typewriter Romantic Writing Text Animation */}
        <div
          style={{
            minHeight: '28px',
            marginBottom: '20px',
            padding: '0 12px',
          }}
        >
          <p
            style={{
              fontSize: '0.92rem',
              fontStyle: 'italic',
              color: '#e0f2fe',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.5px',
              textShadow: '0 0 10px rgba(0, 210, 255, 0.8)',
            }}
          >
            {typedText}
            <span
              style={{
                display: 'inline-block',
                width: '2px',
                height: '14px',
                backgroundColor: '#00d2ff',
                marginLeft: '3px',
                verticalAlign: 'middle',
                boxShadow: '0 0 8px #00d2ff',
                opacity: isTypingDone ? 0.3 : 1,
                animation: 'pulseGlow 0.8s infinite alternate',
              }}
            />
          </p>
        </div>

        {/* Thin Horizontal Divider */}
        <div
          style={{
            width: '140px',
            height: '1.5px',
            background: 'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.8), transparent)',
            marginBottom: '22px',
            boxShadow: '0 0 10px rgba(0, 210, 255, 0.5)',
          }}
        />

        {/* Subtitle Dedication */}
        <div
          ref={dateRef}
          style={{
            fontSize: '0.78rem',
            letterSpacing: '3px',
            color: 'rgba(224, 242, 254, 0.85)',
            fontWeight: '600',
            textTransform: 'uppercase',
            textShadow: '0 0 8px rgba(0, 210, 255, 0.4)',
            marginBottom: '28px',
          }}
        >
          A SINCERE MESSAGE FROM MY HEART 💙
        </div>

        {/* Scroll Down Bounce Arrow */}
        <div className="hero-scroll-indicator" style={{ opacity: 0.8 }}>
          <ChevronDown size={22} color="#38bdf8" style={{ filter: 'drop-shadow(0 0 8px #00d2ff)' }} />
        </div>
      </div>

      {/* SECTION 1.5: 3D GSAP INTERACTIVE LOVE CARD */}
      <GinghamBirthdayCard />

      {/* SECTION 2: SWEET MEMORIES & PHOTO GALLERY (AYU 1, COUPLE, AYU 2) */}
      <SweetMomentsGallery />

      {/* SECTION 3: DIGITAL BOUQUET */}
      <div
        style={{
          background: 'rgba(10, 30, 63, 0.7)',
          backdropFilter: 'blur(18px)',
          borderRadius: '28px',
          border: '1.5px solid rgba(0, 210, 255, 0.4)',
          padding: '24px 12px',
          textAlign: 'center',
          boxShadow: '0 12px 35px rgba(0,0,0,0.6), 0 0 20px rgba(0, 210, 255, 0.15)',
          marginBottom: '36px',
        }}
      >
        <p style={{ fontSize: '0.75rem', letterSpacing: '1.5px', color: '#38bdf8', fontWeight: '600', marginBottom: '4px' }}>
          — A DIGITAL BOUQUET —
        </p>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '4px' }}>
          A Bouquet For You 🌷
        </h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
          Pilih bunga favoritmu, ada pesan kecil di setiap bunganya 🤍
        </p>

        {/* Bouquet PNG Banner */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
          <img
            src="/bunga bucket no bg.png"
            alt="Bouquet Banner"
            style={{
              width: '80px',
              height: 'auto',
              filter: 'drop-shadow(0 0 14px #00d2ff) drop-shadow(0 0 25px #38bdf8)',
            }}
          />
        </div>

        {/* SVG Bouquet */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '350px',
            height: '240px',
            margin: '0 auto 20px',
          }}
        >
          <svg viewBox="0 0 350 240" width="100%" height="100%">
            <defs>
              <linearGradient id="potGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="60%" stopColor="#00d2ff" />
                <stop offset="100%" stopColor="#0052cc" />
              </linearGradient>
            </defs>

            <path d="M 175 195 Q 90 140, 30 70" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 85 130 Q 70 125, 65 140 Z" fill="#0284c7" />

            <path d="M 175 195 Q 125 110, 100 45" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 125 110 Q 140 105, 140 120 Z" fill="#0284c7" />

            <path d="M 175 195 L 175 30" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
            <path d="M 175 115 Q 160 105, 160 120 Z" fill="#0284c7" />

            <path d="M 175 195 Q 225 110, 250 45" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 225 110 Q 210 105, 210 120 Z" fill="#0284c7" />

            <path d="M 175 195 Q 260 140, 320 70" fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 265 130 Q 280 125, 285 140 Z" fill="#0284c7" />

            <path d="M 115 160 C 115 160, 95 215, 120 225 C 145 235, 205 235, 230 225 C 255 215, 235 160, 235 160 Z" fill="url(#potGrad)" stroke="#ffffff" strokeWidth="1.5" filter="drop-shadow(0 8px 15px rgba(0,0,0,0.6))" />
            <circle cx="175" cy="190" r="11" fill="#ffffff" />
            <circle cx="175" cy="190" r="7" fill="#00d2ff" />
            <path d="M 175 190 C 150 175, 140 200, 175 190 Z" fill="#ffffff" />
            <path d="M 175 190 C 200 175, 210 200, 175 190 Z" fill="#ffffff" />
          </svg>

          {/* Clickable Flower Nodes */}
          <div
            className="flower-node-rose"
            onClick={() => handleFlowerSelect('rose')}
            style={{
              position: 'absolute',
              left: '4px',
              top: '32px',
              fontSize: '2.4rem',
              cursor: 'pointer',
              filter: activeFlower === 'rose' ? 'drop-shadow(0 0 16px #38bdf8)' : 'drop-shadow(0 0 4px rgba(0,0,0,0.5))',
              transform: activeFlower === 'rose' ? 'scale(1.25)' : 'scale(1)',
              transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.3s ease',
            }}
          >
            🌹
          </div>

          <div
            className="flower-node-tulip"
            onClick={() => handleFlowerSelect('tulip')}
            style={{
              position: 'absolute',
              left: '74px',
              top: '8px',
              fontSize: '2.4rem',
              cursor: 'pointer',
              filter: activeFlower === 'tulip' ? 'drop-shadow(0 0 16px #60a5fa)' : 'drop-shadow(0 0 4px rgba(0,0,0,0.5))',
              transform: activeFlower === 'tulip' ? 'scale(1.25)' : 'scale(1)',
              transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.3s ease',
            }}
          >
            🌷
          </div>

          <div
            className="flower-node-sakura"
            onClick={() => handleFlowerSelect('sakura')}
            style={{
              position: 'absolute',
              left: '50%',
              transform: activeFlower === 'sakura' ? 'translateX(-50%) scale(1.3)' : 'translateX(-50%) scale(1)',
              top: '-14px',
              fontSize: '2.8rem',
              cursor: 'pointer',
              filter: activeFlower === 'sakura' ? 'drop-shadow(0 0 18px #93c5fd)' : 'drop-shadow(0 0 4px rgba(0,0,0,0.5))',
              transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.3s ease',
            }}
          >
            🌸
          </div>

          <div
            className="flower-node-sunflower"
            onClick={() => handleFlowerSelect('sunflower')}
            style={{
              position: 'absolute',
              right: '74px',
              top: '8px',
              fontSize: '2.4rem',
              cursor: 'pointer',
              filter: activeFlower === 'sunflower' ? 'drop-shadow(0 0 16px #38bdf8)' : 'drop-shadow(0 0 4px rgba(0,0,0,0.5))',
              transform: activeFlower === 'sunflower' ? 'scale(1.25)' : 'scale(1)',
              transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.3s ease',
            }}
          >
            🌻
          </div>

          <div
            className="flower-node-daisy"
            onClick={() => handleFlowerSelect('daisy')}
            style={{
              position: 'absolute',
              right: '4px',
              top: '32px',
              fontSize: '2.4rem',
              cursor: 'pointer',
              filter: activeFlower === 'daisy' ? 'drop-shadow(0 0 16px #00d2ff)' : 'drop-shadow(0 0 4px rgba(0,0,0,0.5))',
              transform: activeFlower === 'daisy' ? 'scale(1.25)' : 'scale(1)',
              transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.3s ease',
            }}
          >
            🌼
          </div>
        </div>

        {/* Flower Selection Badge Buttons */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '18px',
          }}
        >
          {Object.keys(flowerCompliments).map((key) => {
            const item = flowerCompliments[key];
            const isSelected = activeFlower === key;
            return (
              <button
                key={key}
                onClick={() => handleFlowerSelect(key)}
                style={{
                  background: isSelected
                    ? `linear-gradient(135deg, rgba(0, 210, 255, 0.3) 0%, rgba(0, 102, 255, 0.2) 100%)`
                    : 'rgba(255, 255, 255, 0.05)',
                  border: isSelected ? `1.5px solid #00d2ff` : '1px solid rgba(96, 165, 250, 0.25)',
                  color: '#fff',
                  padding: '8px 14px',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: isSelected ? `0 0 15px rgba(0, 210, 255, 0.4)` : 'none',
                  transition: 'all 0.25s ease',
                }}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Compliment Message Box */}
        <div
          className="compliment-toast-box"
          style={{
            padding: '16px',
            background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.18) 0%, rgba(10, 30, 63, 0.9) 100%)',
            border: `1.5px solid ${flowerCompliments[activeFlower].color}`,
            borderRadius: '20px',
            boxShadow: `0 0 20px rgba(0, 210, 255, 0.25)`,
            transition: 'all 0.3s ease',
          }}
        >
          <p
            style={{
              fontSize: '0.9rem',
              lineHeight: '1.5',
              color: '#ffffff',
              fontWeight: '500',
            }}
          >
            "{flowerCompliments[activeFlower].text}"
          </p>
        </div>
      </div>

      {/* SECTION 4: A LETTER FOR YOU — TYPEWRITER EFFECT */}
      <LetterTypewriter />

      {/* SECTION 5: REASONS WHY I CHOOSE YOU */}
      <ReasonsWhySection onSelectReason={(reason) => setSelectedReason(reason)} />

      {/* SECTION 6: INTERACTIVE BALIKAN DECISION */}
      <InteractiveConfessionSection />

      {/* SECTION 7: SPECIAL PLAYLIST */}
      <div
        style={{
          background: 'rgba(10, 30, 63, 0.75)',
          backdropFilter: 'blur(16px)',
          borderRadius: '24px',
          border: '1.5px solid rgba(96, 165, 250, 0.35)',
          padding: '22px 16px',
          textAlign: 'center',
          boxShadow: '0 12px 35px rgba(0,0,0,0.6)',
          marginBottom: '36px',
        }}
      >
        <p style={{ fontSize: '0.75rem', letterSpacing: '1.5px', color: '#38bdf8', fontWeight: '600', marginBottom: '4px' }}>
          — ROMANTIC PLAYLIST —
        </p>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', marginBottom: '16px' }}>
          Special Songs For Us 🎵
        </h3>

        {/* Spinning Vinyl Disc */}
        <div
          style={{
            position: 'relative',
            width: '130px',
            height: '130px',
            margin: '0 auto 16px',
          }}
        >
          <div
            ref={vinylRef}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #333 15%, #111 20%, #222 35%, #050505 60%)',
              border: '3px solid rgba(0, 210, 255, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 25px rgba(0,210,255,0.4)',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00d2ff 0%, #38bdf8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Music size={20} color="#fff" />
            </div>
          </div>
        </div>

        {/* Track Title */}
        <h4 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '2px', fontFamily: 'var(--font-display)' }}>
          {playlist[currentTrack].title}
        </h4>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
          {playlist[currentTrack].artist}
        </p>

        {/* Audio Progress Slider Line */}
        <div
          style={{
            width: '100%',
            height: '5px',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '10px',
            marginBottom: '16px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${audioProgress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #00d2ff, #38bdf8)',
              transition: 'width 0.2s linear',
            }}
          />
        </div>

        {/* Playback Control Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
          <button 
            onClick={() => playSpecificTrack((currentTrack - 1 + playlist.length) % playlist.length)} 
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            <SkipBack size={24} />
          </button>

          <button
            onClick={togglePlay}
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00d2ff 0%, #0066ff 100%)',
              border: 'none',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px #00d2ff',
              cursor: 'pointer',
            }}
          >
            {isPlaying ? <Pause size={24} fill="#fff" /> : <Play size={24} fill="#fff" style={{ marginLeft: '2px' }} />}
          </button>

          <button 
            onClick={() => playSpecificTrack((currentTrack + 1) % playlist.length)} 
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            <SkipForward size={24} />
          </button>
        </div>

        {/* Song List Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {playlist.map((song, idx) => (
            <div
              key={song.id}
              onClick={() => playSpecificTrack(idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '16px',
                background: currentTrack === idx 
                  ? 'linear-gradient(135deg, rgba(0,210,255,0.3) 0%, rgba(0,102,255,0.18) 100%)' 
                  : 'rgba(255,255,255,0.04)',
                border: currentTrack === idx ? '1.5px solid #00d2ff' : '1px solid rgba(96, 165, 250, 0.2)',
                cursor: 'pointer',
                boxShadow: currentTrack === idx ? '0 0 15px rgba(0,210,255,0.25)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: currentTrack === idx ? '#00d2ff' : 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem',
                    fontWeight: '700',
                    color: '#fff',
                  }}
                >
                  {currentTrack === idx && isPlaying ? <Music size={14} /> : idx + 1}
                </div>
                <div style={{ textAlign: 'left' }}>
                  <p style={{ fontSize: '0.88rem', fontWeight: '600', color: currentTrack === idx ? '#38bdf8' : '#ffffff' }}>
                    {song.title}
                  </p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {song.artist}
                  </p>
                </div>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {song.duration}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 8: JAR OF NOTES */}
      <div
        style={{
          background: 'rgba(10, 30, 63, 0.65)',
          backdropFilter: 'blur(16px)',
          borderRadius: '24px',
          border: '1px solid rgba(96, 165, 250, 0.3)',
          padding: '20px 16px',
          textAlign: 'center',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          marginBottom: '36px',
          position: 'relative',
        }}
      >
        {/* Mascot Sticker */}
        <img
          src="/lucu 2 no bg.png"
          alt="Cute Mascot"
          style={{
            position: 'absolute',
            top: '-20px',
            right: '12px',
            width: '58px',
            height: 'auto',
            filter: 'drop-shadow(0 0 10px #00d2ff)',
            pointerEvents: 'none',
          }}
        />
        <p style={{ fontSize: '0.75rem', letterSpacing: '1.5px', color: '#38bdf8', fontWeight: '600', marginBottom: '4px' }}>
          — SINCERE THOUGHTS —
        </p>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '4px' }}>
          Janji & Doa Tulusku Untukmu
        </h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
          Shake the jar to read a little note 📜
        </p>

        <div ref={jarRef} style={{ fontSize: '3.5rem', marginBottom: '12px', cursor: 'pointer' }} onClick={handleShakeJar}>
          🫙
        </div>

        <button
          onClick={handleShakeJar}
          style={{
            background: 'linear-gradient(135deg, #00d2ff 0%, #0066ff 100%)',
            color: '#fff',
            border: 'none',
            padding: '10px 22px',
            borderRadius: '20px',
            fontSize: '0.88rem',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 0 15px rgba(0,210,255,0.4)',
          }}
        >
          Shake the Jar ✨
        </button>

        {selectedNote && (
          <div
            className="note-popup"
            style={{
              marginTop: '26px',
              padding: '26px 16px 18px',
              background: 'linear-gradient(145deg, #f0f9ff 0%, #e0f2fe 100%)',
              color: '#0f172a',
              borderRadius: '20px',
              border: '2.5px solid #38bdf8',
              fontSize: '0.92rem',
              fontWeight: '600',
              boxShadow: '0 12px 30px rgba(0,0,0,0.6), 0 0 25px rgba(0, 210, 255, 0.35)',
              lineHeight: '1.55',
              position: 'relative',
              textAlign: 'center',
            }}
          >
            {/* Paper Washi Tape Header Ornament */}
            <div
              style={{
                position: 'absolute',
                top: '-14px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(135deg, #00d2ff 0%, #0066ff 100%)',
                color: '#ffffff',
                padding: '4px 14px',
                borderRadius: '12px',
                fontSize: '0.72rem',
                letterSpacing: '0.8px',
                fontWeight: '700',
                boxShadow: '0 4px 10px rgba(0,0,0,0.35)',
                whiteSpace: 'nowrap',
                zIndex: 5,
              }}
            >
              📜 SPECIAL NOTE FOR AYU 💙
            </div>

            <p style={{ marginTop: '4px', fontFamily: 'var(--font-body)' }}>
              "{selectedNote}"
            </p>
          </div>
        )}
      </div>

      {/* SECTION 9: ELEGANT FAREWELL */}
      <FarewellSection onOpenCelebration={handleOpenCelebrationModal} />

      {/* REASON DETAIL MODAL */}
      {selectedReason && (
        <div
          onClick={() => setSelectedReason(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(3, 12, 27, 0.9)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(165deg, #0a1e3f 0%, #041026 100%)',
              border: '1.5px solid #00d2ff',
              padding: '24px 20px',
              borderRadius: '24px',
              maxWidth: '340px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 25px 60px rgba(0,0,0,0.9), 0 0 30px rgba(0, 210, 255, 0.4)',
              position: 'relative',
            }}
          >
            <button
              onClick={() => setSelectedReason(null)}
              style={{
                position: 'absolute',
                top: '-12px',
                right: '-12px',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: '#00d2ff',
                color: '#fff',
                border: '2px solid #fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 10px #00d2ff',
              }}
            >
              <X size={18} />
            </button>

            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>
              {selectedReason.icon}
            </div>

            <div
              style={{
                display: 'inline-block',
                padding: '4px 12px',
                background: 'rgba(0, 210, 255, 0.15)',
                borderRadius: '12px',
                fontSize: '0.75rem',
                color: '#38bdf8',
                fontWeight: '700',
                marginBottom: '10px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              {selectedReason.tag}
            </div>

            <h4
              style={{
                color: '#ffffff',
                fontSize: '1.25rem',
                fontFamily: 'var(--font-display)',
                marginBottom: '12px',
              }}
            >
              {selectedReason.title}
            </h4>

            <p
              style={{
                color: '#e0f2fe',
                fontSize: '0.9rem',
                lineHeight: '1.6',
                marginBottom: '20px',
              }}
            >
              "{selectedReason.desc}"
            </p>

            <button
              onClick={() => setSelectedReason(null)}
              style={{
                padding: '9px 24px',
                background: 'linear-gradient(135deg, #00d2ff 0%, #0066ff 100%)',
                border: 'none',
                color: '#fff',
                borderRadius: '20px',
                fontSize: '0.88rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 0 15px rgba(0,210,255,0.4)',
              }}
            >
              Close 💙
            </button>
          </div>
        </div>
      )}

      {/* SPECIAL HUG CELEBRATION MODAL */}
      {showCelebrationModal && (
        <div
          onClick={() => setShowCelebrationModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(145deg, #0a1e3f 0%, #041026 100%)',
              border: '1.5px solid var(--neon-pink)',
              padding: '28px 20px',
              borderRadius: '24px',
              maxWidth: '320px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 0 40px var(--neon-pink)',
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>💙✨🤗</div>
            <h3 className="neon-text" style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', marginBottom: '8px' }}>
              A Sweet Hug For Ayu
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#e0f2fe', lineHeight: '1.55', marginBottom: '20px' }}>
              Semoga apapun yang lagi kamu jalanin lancar dan selalu dimudahkan yaa. Tetap semangat, jaga kesehatan, dan jangan lupa tersenyum! 🤍
            </p>

            <button
              onClick={() => setShowCelebrationModal(false)}
              style={{
                padding: '9px 26px',
                background: 'rgba(0,210,255,0.2)',
                border: '1.5px solid var(--neon-pink)',
                color: '#fff',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              Thank You 💙
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
