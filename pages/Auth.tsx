
import React, { useState } from 'react';
import { PageState } from '../types';
import { Eye, EyeOff } from 'lucide-react';

interface AuthPageProps {
  currentPage: PageState;
  onNavigate: (page: PageState) => void;
  onLogin: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ currentPage, onNavigate, onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPage === 'LOGIN') {
      if (email && password) {
         // Trigger error for demo if email contains 'error'
         if(email.includes("error") || password.includes("error")) {
             setError(true);
         } else {
             onLogin();
         }
      } else {
        setError(true);
      }
    } else if (currentPage === 'SIGNUP') {
       onLogin();
    } else {
        // Forgot password flow
        alert("Reset link sent!");
        onNavigate('LOGIN');
    }
  };

  const isLogin = currentPage === 'LOGIN';
  const isSignup = currentPage === 'SIGNUP';
  const isForgot = currentPage === 'FORGOT_PASSWORD';

  // Using an image that resembles a desk/laptop setup
  const bgImage = "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center relative font-sans" 
         style={{ backgroundImage: `url("${bgImage}")` }}>
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#1e3a8a]/40 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 w-full max-w-[480px] px-4 mt-10 mb-auto flex-1 flex flex-col justify-center">
        
        <div className="bg-[#f0f7ff] rounded-lg shadow-2xl overflow-hidden border border-blue-100/50 backdrop-blur-sm">
            
            {/* Error Banner matching Page 2 */}
            {error && isLogin && (
                <div className="bg-[#ff4500] text-white text-center py-3 text-sm font-medium animate-in slide-in-from-top">
                    Incorrect Email or Password
                </div>
            )}

            <div className="p-8 md:p-12">
                {/* Logo Area */}
                <div className="flex items-center gap-4 mb-8">
                    {/* Custom Logo SVG matching design (Bowl/Droplet/Swoosh) */}
                    <div className="shrink-0 text-[#1e3a8a]">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Bowl/Base */}
                            <path d="M10 22C10 29.732 16.268 36 24 36C31.732 36 38 29.732 38 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M10 22L38 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            
                            {/* Droplet */}
                            <path d="M24 12C24 12 20 17 20 19.5C20 21.7091 21.7909 23.5 24 23.5C26.2091 23.5 28 21.7091 28 19.5C28 17 24 12 24 12Z" fill="currentColor"/>
                            
                            {/* Swoosh/Circle Element */}
                            <path d="M42 16C44 18 45 21 45 24C45 35.598 35.598 45 24 45C12.402 45 3 35.598 3 24C3 18 6 14 9 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" opacity="0.5"/>
                            <path d="M40 12L43 16L46 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
                        </svg>
                    </div>
                    <div>
                        <h2 className="font-bold text-[#1e3a8a] text-xl leading-tight tracking-tight font-serif">Multiplying Disciplers</h2>
                        <p className="text-[11px] text-slate-500 leading-tight mt-0.5 font-medium">Equipping You To Become A Multiplying Discipler</p>
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-[#111827] mb-6">
                    {isLogin ? 'Log In' : isSignup ? 'Sign up for one month free trial' : 'Reset Password'}
                </h1>

                {isForgot && (
                    <p className="text-sm text-gray-600 mb-6">
                       Enter your email to reset your password.
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    
                    <div>
                        <input 
                            type="email" 
                            placeholder="Email" 
                            value={email}
                            onChange={e => { setEmail(e.target.value); setError(false); }}
                            className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#ff4500] transition-all shadow-sm"
                        />
                    </div>

                    {!isForgot && (
                         <div>
                             <div className="relative">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    placeholder="Password" 
                                    value={password}
                                    onChange={e => { setPassword(e.target.value); setError(false); }}
                                    className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#ff4500] transition-all shadow-sm"
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                             </div>
                             {isLogin && (
                                <div className="flex justify-end mt-2">
                                    <button type="button" onClick={() => onNavigate('FORGOT_PASSWORD')} className="text-xs text-gray-500 hover:text-[#ff4500]">
                                        Forgot your password?
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="w-full bg-[#ff4500] hover:bg-[#e03e00] text-white font-bold py-3.5 rounded-lg shadow-md transition-colors text-sm uppercase tracking-wide"
                    >
                        {isLogin ? 'Login' : isSignup ? 'Start a Free Trial' : 'Send Reset Link'}
                    </button>
                </form>

                {isLogin && (
                    <div className="mt-8 text-center space-y-4">
                        <p className="text-sm text-gray-600">
                            Don't have an account ? <button onClick={() => onNavigate('SIGNUP')} className="text-[#ff4500] font-medium">Join for Free</button>
                        </p>
                        <p className="text-xs text-gray-400 border-t border-blue-100 pt-4">
                            If you haven't recieved confirmation email, <button className="text-[#ff4500] hover:underline">you can resend it.</button>
                        </p>
                    </div>
                )}

                {isSignup && (
                    <div className="mt-6 text-center text-sm text-gray-600">
                        Already have an account? <button onClick={() => onNavigate('LOGIN')} className="text-[#ff4500] font-bold">Log in</button>
                        <p className="mt-4 text-xs text-gray-400 leading-relaxed text-left border-t border-blue-100 pt-4">
                            By clicking "Start a free Trial" I am confirming I am 16 or older and I accept the Terms of use, the Privacy Policy, the Cookies Policy, and agree to receive news and promotions.
                        </p>
                    </div>
                )}

                {isForgot && (
                     <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">Remember your password? <button type="button" onClick={() => onNavigate('LOGIN')} className="text-[#ff4500] font-bold">Log in</button></p>
                     </div>
                )}
            </div>
        </div>
      </div>
      
      {/* Footer Outside Card */}
      <div className="relative z-10 py-8 w-full text-center px-4">
         <div className="text-xs text-white/80 flex flex-wrap justify-center gap-x-1 mb-2">
            <a href="#" className="hover:text-white hover:underline">Terms</a> <span>|</span>
            <a href="#" className="hover:text-white hover:underline">Privacy Policy</a> <span>|</span>
            <a href="#" className="hover:text-white hover:underline">Cookies Policy</a> <span>|</span>
            <a href="#" className="hover:text-white hover:underline">Contact</a> <span>|</span>
            <a href="#" className="hover:text-white hover:underline">Accessibility Statement</a>
         </div>
         <p className="text-[10px] text-white/60">
            © 2025 Multiplying Disciplers — Built with Moodle. © 2025 Emanuel Prinz. All rights reserved.
         </p>
      </div>
    </div>
  );
};

export default AuthPage;
