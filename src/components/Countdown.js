import React, { useState, useEffect } from "react";
import ctdnmob from "../assets/section-ctdnmob.png";
import "../App.css";

function Countdown({ targetDate }) {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetTime = new Date(targetDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetTime - now;

      if (distance > 0) {
        setTimeRemaining({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const formatNumber = (num) => {
    return num.toString().padStart(2, "0");
  };

  return (
    <div className="countdown-section">
      <img className="ctdn-img" src={ctdnmob} />
      <span className="countdown-title">
        COUNTDOWN TO
        <br /> G20 SOVEREIGN WEALTH & CAPITAL WEEK
      </span>
      <div className="countdown-container">
        <div className="countdown-item">
          <div className="countdown-number">
            {formatNumber(timeRemaining.days)}
          </div>
          <div className="countdown-label">DAYS</div>
        </div>
        <div className="countdown-item">
          <div className="countdown-number">
            {formatNumber(timeRemaining.hours)}
          </div>
          <div className="countdown-label">HOURS</div>
        </div>
        <div className="countdown-item">
          <div className="countdown-number">
            {formatNumber(timeRemaining.minutes)}
          </div>
          <div className="countdown-label">MINUTES</div>
        </div>
        <div className="countdown-item">
          <div className="countdown-number">
            {formatNumber(timeRemaining.seconds)}
          </div>
          <div className="countdown-label">SECONDS</div>
        </div>
      </div>
      <span className="countdown-desc">
        AN EXCLUSIVE, INVITATION-ONLY CONVENING FOR SENIOR GLOBAL CAPITAL
        ALLOCATORS AND POLICY LEADERS.
      </span>
    </div>
  );
}

export default Countdown;
