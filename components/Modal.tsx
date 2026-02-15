import React, { useState } from 'react';
import { Button } from './Button';
import { submitRequestAccess } from '../services/sheetService';
import { FormData } from '../types';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<FormData>({ name: '', linkedin: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const validateLinkedIn = (url: string) => {
    const regex = /^(https?:\/\/)?(www\.)?linkedin\.com\/.*$/i;
    return regex.test(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateLinkedIn(formData.linkedin)) {
      setError("Please enter a valid LinkedIn URL (e.g. linkedin.com/in/yourname)");
      return;
    }

    setIsSubmitting(true);
    await submitRequestAccess(formData);
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset after success
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({ name: '', linkedin: '', email: '' });
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-card rounded-2xl p-8 border border-white/5 shadow-2xl animate-fade-in-up">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-textMuted hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {isSuccess ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-primary mb-2">Request Received</h3>
            <p className="text-textMuted">We'll be in touch soon.</p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-semibold text-textMain mb-6 tracking-tight">Request Access</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-textMuted mb-1.5 ml-1">Name</label>
                <input
                  required
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary/50 transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm text-textMuted mb-1.5 ml-1">LinkedIn URL</label>
                <input
                  required
                  name="linkedin"
                  type="url"
                  value={formData.linkedin}
                  onChange={handleChange}
                  className={`w-full bg-[#1A1A1A] border rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary/50 transition-colors ${
                    error ? 'border-red-500/50' : 'border-white/10'
                  }`}
                  placeholder="https://linkedin.com/in/..."
                />
                {error && <p className="text-red-400 text-xs mt-1.5 ml-1">{error}</p>}
              </div>
              <div>
                <label className="block text-sm text-textMuted mb-1.5 ml-1">Email</label>
                <input
                  required
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary/50 transition-colors"
                  placeholder="you@company.com"
                />
              </div>

              <div className="pt-2">
                <Button 
                  type="submit" 
                  fullWidth 
                  disabled={isSubmitting}
                  className={isSubmitting ? "opacity-70 cursor-not-allowed" : ""}
                >
                  {isSubmitting ? 'Processing...' : 'Request Access'}
                </Button>
              </div>

              <p className="text-xs text-center text-textMuted pt-2">
                We'll notify you when Stevve is ready.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
};