import { useState } from 'react';
import { Phone, Mail } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import Modal from '../common/Modal';
import Button from '../common/Button';

function AuthModalInner({ authModalMode, openAuthModal, loginUser }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [step, setStep] = useState('form');
  const [otp, setOtp] = useState('1234');
  const [error, setError] = useState('');

  const isSignup = authModalMode === 'signup';

  const handleContinue = (e) => {
    e.preventDefault();
    if (isSignup && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!contact.trim() || contact.trim().length < 5) {
      setError('Please enter a valid mobile number or email.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.trim().length < 4) {
      setError('Enter the 4-digit OTP (demo: 1234).');
      return;
    }
    loginUser({
      name: name.trim() || 'Aarav Patel',
      contact: contact.trim(),
    });
  };

  return (
    <div className="p-4 sm:p-6">
      {step === 'form' ? (
        <form onSubmit={handleContinue} className="flex flex-col gap-3">
          {isSignup && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              aria-label="Full Name"
              className="h-[46px] px-3.5 text-base"
              style={{
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border-strong)',
              }}
            />
          )}

          <div
            className="flex items-center gap-2.5 h-[46px] px-3.5"
            style={{
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border-strong)',
            }}
          >
            <Phone size={16} color="var(--color-text-secondary)" aria-hidden="true" />
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Phone number or Email"
              aria-label="Phone number or Email"
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: 'var(--text-subhead)',
                minWidth: 0,
              }}
            />
          </div>

          {error && (
            <p role="alert" className="text-xs" style={{ color: 'var(--color-accent)' }}>
              {error}
            </p>
          )}

          <Button type="submit" fullWidth size="lg" className="h-[46px]">
            Send One Time Password
          </Button>

          <div className="text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
            or
          </div>

          <Button
            variant="outline"
            fullWidth
            size="lg"
            className="h-[46px]"
            onClick={() =>
              loginUser({
                name: name.trim() || 'Aarav Patel',
                contact: 'aarav.patel@example.com',
              })
            }
          >
            <Mail size={16} color="var(--color-accent)" />
            <span>Continue with Demo Account</span>
          </Button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="flex flex-col gap-3">
          <p className="text-sm" style={{ color: 'var(--color-text-body)' }}>
            Enter the 4-digit verification code sent to <strong>{contact}</strong> (Demo OTP:{' '}
            <strong>1234</strong>).
          </p>
          <input
            type="text"
            maxLength={4}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            aria-label="One Time Password"
            className="h-12 text-center tracking-[8px] text-xl font-semibold"
            style={{
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border-strong)',
            }}
          />
          {error && (
            <p role="alert" className="text-xs" style={{ color: 'var(--color-accent)' }}>
              {error}
            </p>
          )}
          <Button type="submit" fullWidth size="lg" className="h-[46px]">
            Verify & Continue
          </Button>
        </form>
      )}

      <div
        className="mt-5 pt-4 text-sm"
        style={{
          borderTop: '1px solid var(--color-border)',
          color: 'var(--color-text-body)',
        }}
      >
        {isSignup ? 'Already have an account? ' : 'New to Cravio? '}
        <Button
          variant="ghost"
          size="sm"
          className="!p-0"
          onClick={() => openAuthModal(isSignup ? 'login' : 'signup')}
        >
          {isSignup ? 'Log in' : 'Create account'}
        </Button>
      </div>
    </div>
  );
}

export default function AuthModal() {
  const { authModalMode, openAuthModal, closeAuthModal, loginUser } = useApp();

  return (
    <Modal
      isOpen={Boolean(authModalMode)}
      onClose={closeAuthModal}
      title={authModalMode === 'signup' ? 'Sign up' : 'Login'}
      titlePrefix={
        <img
          src="/cravio-icon.png"
          alt="Cravio"
          className="w-8 h-8 object-contain"
          style={{ borderRadius: 'var(--radius-pill)' }}
        />
      }
      maxWidth="430px"
      ariaLabelledBy="auth-modal-title"
    >
      {authModalMode && (
        <AuthModalInner
          key={authModalMode}
          authModalMode={authModalMode}
          openAuthModal={openAuthModal}
          loginUser={loginUser}
        />
      )}
    </Modal>
  );
}
