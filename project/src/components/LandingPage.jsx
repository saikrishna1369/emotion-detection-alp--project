import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';
import { Heart, Star, Brain } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-bg">
      <div className="landing-header">
        <div className="landing-logo">
          <Brain className="landing-logo-icon" />
        </div>
        <div className="landing-title">Adapto</div>
        <div className="landing-subtitle">Emotion-Centric Adaptive Education</div>
        <div className="landing-desc">
          Personalized, emotion-aware learning games for students and Instructors.
        </div>
      </div>
      <div className="landing-features">
        <div className="landing-feature">
          <Heart className="landing-feature-icon heart" />
          <div className="landing-feature-label">Emotion-Aware</div>
        </div>
        <div className="landing-feature">
          <Star className="landing-feature-icon star" />
          <div className="landing-feature-label">Adaptive Games</div>
        </div>
        <div className="landing-feature">
          <Brain className="landing-feature-icon brain" />
          <div className="landing-feature-label">Instructor Insights</div>
        </div>
      </div>
      <div className="landing-card">
        <button
          className="landing-btn student"
          onClick={() => navigate('/login/student')}
        >
          Student Login
        </button>
        <button
          className="landing-btn therapist"
          onClick={() => navigate('/login/therapist')}
        >
          Instructor Login
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
