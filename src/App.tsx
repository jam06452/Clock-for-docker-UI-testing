import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}/${month}/${day}`;
  };

  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const milliseconds = time.getMilliseconds();

  // Smooth second hand with milliseconds
  const secondAngle = (seconds + milliseconds / 1000) * 6;
  const minuteAngle = (minutes + seconds / 60) * 6;
  const hourAngle = (hours + minutes / 60) * 30;

  return (
    <div className="clock-container">
      {/* Decorative curved lines */}
      <svg className="decorative-curves" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
        {/* Teal curve */}
        <path
          d="M-50,400 Q200,100 500,400 T1050,400"
          stroke="#0d9488"
          strokeWidth="8"
          fill="none"
          opacity="0.6"
        />
        {/* Green curve */}
        <path
          d="M-50,500 Q250,200 550,500 T1100,500"
          stroke="#22c55e"
          strokeWidth="6"
          fill="none"
          opacity="0.5"
        />
        {/* Brown curve */}
        <path
          d="M-50,600 Q300,300 600,600 T1150,600"
          stroke="#92400e"
          strokeWidth="7"
          fill="none"
          opacity="0.5"
        />
        {/* Maroon curve */}
        <path
          d="M-50,700 Q350,400 650,700 T1200,700"
          stroke="#7f1d1d"
          strokeWidth="8"
          fill="none"
          opacity="0.6"
        />
        {/* Additional accent curves */}
        <path
          d="M100,-50 Q400,200 100,450"
          stroke="#0d9488"
          strokeWidth="6"
          fill="none"
          opacity="0.4"
        />
        <path
          d="M900,-50 Q600,200 900,450"
          stroke="#7f1d1d"
          strokeWidth="6"
          fill="none"
          opacity="0.4"
        />
      </svg>

      {/* Date display */}
      <div className="date-display">
        {formatDate(time)}
      </div>

      {/* Analog Clock */}
      <div className="clock-wrapper">
        <svg className="analog-clock" viewBox="0 0 300 300">
          {/* Clock face background */}
          <circle
            cx="150"
            cy="150"
            r="140"
            fill="rgba(255, 255, 255, 0.1)"
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="2"
          />

          {/* Hour markers */}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 30 - 90) * (Math.PI / 180);
            const x1 = 150 + 115 * Math.cos(angle);
            const y1 = 150 + 115 * Math.sin(angle);
            const x2 = 150 + 125 * Math.cos(angle);
            const y2 = 150 + 125 * Math.sin(angle);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(255, 255, 255, 0.8)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}

          {/* Minute markers */}
          {Array.from({ length: 60 }, (_, i) => {
            if (i % 5 === 0) return null;
            const angle = (i * 6 - 90) * (Math.PI / 180);
            const x1 = 150 + 120 * Math.cos(angle);
            const y1 = 150 + 120 * Math.sin(angle);
            const x2 = 150 + 125 * Math.cos(angle);
            const y2 = 150 + 125 * Math.sin(angle);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(255, 255, 255, 0.4)"
                strokeWidth="1"
                strokeLinecap="round"
              />
            );
          })}

          {/* Hour hand */}
          <line
            x1="150"
            y1="150"
            x2={150 + 70 * Math.cos((hourAngle - 90) * (Math.PI / 180))}
            y2={150 + 70 * Math.sin((hourAngle - 90) * (Math.PI / 180))}
            stroke="rgba(255, 255, 255, 0.95)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Minute hand */}
          <line
            x1="150"
            y1="150"
            x2={150 + 100 * Math.cos((minuteAngle - 90) * (Math.PI / 180))}
            y2={150 + 100 * Math.sin((minuteAngle - 90) * (Math.PI / 180))}
            stroke="rgba(255, 255, 255, 0.9)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Second hand */}
          <line
            x1="150"
            y1="150"
            x2={150 + 110 * Math.cos((secondAngle - 90) * (Math.PI / 180))}
            y2={150 + 110 * Math.sin((secondAngle - 90) * (Math.PI / 180))}
            stroke="#f87171"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Center dot */}
          <circle cx="150" cy="150" r="8" fill="rgba(255, 255, 255, 0.95)" />
          <circle cx="150" cy="150" r="4" fill="#1e1b4b" />
        </svg>
      </div>
    </div>
  );
}

export default App;
