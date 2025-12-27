'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { UserPlus, User, Mail, Lock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);

    const result = await signup(name, email, password);

    if (result.success) {
      router.push('/');
    } else {
      setError(result.error || 'Signup failed');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center position-relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 50%, #475569 75%, #64748b 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 20s ease infinite'
    }}>
      {/* Animated Background Elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{ pointerEvents: 'none', zIndex: 0 }}>
        <div className="position-absolute rounded-circle" style={{
          top: '-10rem',
          right: '-10rem',
          width: '24rem',
          height: '24rem',
          background: 'rgba(99, 102, 241, 0.1)',
          filter: 'blur(80px)',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div className="position-absolute rounded-circle" style={{
          bottom: '-10rem',
          left: '-10rem',
          width: '24rem',
          height: '24rem',
          background: 'rgba(139, 92, 246, 0.1)',
          filter: 'blur(80px)',
          animation: 'float 6s ease-in-out infinite',
          animationDelay: '3s'
        }}></div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6 col-xl-5 position-relative" style={{ zIndex: 10 }}>
            {/* Logo/Header */}
            <div className="text-center mb-5">
              <h1 className="display-4 fw-bold text-white mb-3" style={{ letterSpacing: '-0.02em' }}>
                <span className="d-inline-block me-2" style={{ animation: 'float 3s ease-in-out infinite' }}>🎙️</span>
                <span style={{
                  background: 'linear-gradient(to right, #ffffff, #e0e7ff, #ede9fe)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  FinCoach Voice
                </span>
              </h1>
              <p className="text-white-50 fs-5 mb-0">Create your account to get started</p>
            </div>

            {/* Signup Form Card */}
            <div className="card border-0 shadow-lg" style={{
              borderRadius: '1.5rem',
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)'
            }}>
              <div className="card-body p-4 p-md-5">
                {/* Header */}
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="p-3 rounded-3 text-white" style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)'
                  }}>
                    <UserPlus size={24} />
                  </div>
                  <h2 className="h3 fw-bold mb-0 text-dark">Sign Up</h2>
                </div>

                {/* Error Alert */}
                {error && (
                  <div className="alert alert-danger d-flex align-items-center mb-4 border-0 shadow-sm" role="alert" style={{ borderRadius: '0.75rem' }}>
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    <div className="small fw-medium">{error}</div>
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  {/* Name Input */}
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-semibold text-dark mb-2">
                      Full Name
                    </label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-light border-end-0" style={{ borderRadius: '0.75rem 0 0 0.75rem', borderColor: '#dee2e6' }}>
                        <User size={20} className="text-secondary" />
                      </span>
                      <input
                        type="text"
                        id="name"
                        className="form-control border-start-0"
                        style={{ borderRadius: '0 0.75rem 0.75rem 0', borderColor: '#dee2e6' }}
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold text-dark mb-2">
                      Email Address
                    </label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-light border-end-0" style={{ borderRadius: '0.75rem 0 0 0.75rem', borderColor: '#dee2e6' }}>
                        <Mail size={20} className="text-secondary" />
                      </span>
                      <input
                        type="email"
                        id="email"
                        className="form-control border-start-0"
                        style={{ borderRadius: '0 0.75rem 0.75rem 0', borderColor: '#dee2e6' }}
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-semibold text-dark mb-2">
                      Password
                    </label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-light border-end-0" style={{ borderRadius: '0.75rem 0 0 0.75rem', borderColor: '#dee2e6' }}>
                        <Lock size={20} className="text-secondary" />
                      </span>
                      <input
                        type="password"
                        id="password"
                        className="form-control border-start-0"
                        style={{ borderRadius: '0 0.75rem 0.75rem 0', borderColor: '#dee2e6' }}
                        placeholder="Create a password (min. 6 characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Confirm Password Input */}
                  <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label fw-semibold text-dark mb-2">
                      Confirm Password
                    </label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-light border-end-0" style={{ borderRadius: '0.75rem 0 0 0.75rem', borderColor: '#dee2e6' }}>
                        <Lock size={20} className="text-secondary" />
                      </span>
                      <input
                        type="password"
                        id="confirmPassword"
                        className="form-control border-start-0"
                        style={{ borderRadius: '0 0.75rem 0.75rem 0', borderColor: '#dee2e6' }}
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        minLength={6}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn btn-lg w-100 text-white fw-semibold d-flex align-items-center justify-content-center gap-2 mb-4"
                    style={{
                      background: 'linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%)',
                      border: 'none',
                      borderRadius: '0.75rem',
                      padding: '0.875rem',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 14px rgba(16, 185, 129, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 14px rgba(16, 185, 129, 0.3)';
                    }}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Creating account...</span>
                      </>
                    ) : (
                      <>
                        <span>Create Account</span>
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </form>

                {/* Login Link */}
                <div className="text-center">
                  <p className="text-muted small mb-0">
                    Already have an account?{' '}
                    <Link href="/login" className="text-decoration-none fw-semibold" style={{ color: '#6366f1' }}>
                      Login here
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .form-control:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 0.2rem rgba(99, 102, 241, 0.15);
        }
        .input-group-text {
          background-color: #f8f9fa !important;
        }
      `}</style>
    </div>
  );
}
