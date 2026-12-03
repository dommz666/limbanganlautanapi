import React, { useState } from 'react';
import { CloseIcon, CheckIcon } from './Icons';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-grayscale select-none">
      <div 
        className="w-full max-w-md bg-white border border-primary p-6 md:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start border-b border-hairline pb-4">
          <div>
            <div className="font-mono text-[10px] text-secondary uppercase tracking-widest">
              LIMBANGAN LAUTAN API // IDENTIFICATION
            </div>
            <h3 className="text-xl font-black text-primary uppercase tracking-tight">
              {isRegister ? 'OPERATOR REGISTRATION' : 'MEMBER LOGIN'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 border border-hairline hover:border-primary text-secondary hover:text-primary transition-colors"
            aria-label="Close"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            {isRegister && (
              <div>
                <label className="block text-[10px] text-secondary uppercase mb-1">OPERATOR NAME</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="FULL NAME"
                  className="w-full bg-white border border-hairline p-2.5 uppercase text-primary focus:border-primary focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-[10px] text-secondary uppercase mb-1">EMAIL TRANSMISSION</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="OPERATOR@EMAIL.COM"
                className="w-full bg-white border border-hairline p-2.5 uppercase text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] text-secondary uppercase mb-1">SECURITY CIPHER</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-white border border-hairline p-2.5 text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-primary text-white font-bold text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors mt-2"
            >
              {isRegister ? 'CREATE ACCOUNT' : 'AUTHENTICATE'}
            </button>

            <div className="pt-2 text-center border-t border-hairline">
              <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                className="text-secondary hover:text-primary underline text-[11px] uppercase"
              >
                {isRegister
                  ? 'ALREADY REGISTERED? PROCEED TO LOGIN'
                  : 'DON’T HAVE AN ACCOUNT? REGISTER HERE'}
              </button>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center space-y-3 font-mono text-xs">
            <div className="inline-block p-3 bg-primary text-white">
              <CheckIcon className="w-6 h-6" />
            </div>
            <p className="font-bold uppercase text-primary">[CREDENTIALS VERIFIED]</p>
            <p className="text-secondary text-[11px]">WELCOME TO LIMBANGAN LAUTAN API POP MILITARY DIVISION.</p>
          </div>
        )}
      </div>
    </div>
  );
};
