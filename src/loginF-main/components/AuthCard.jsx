import React, { useState } from 'react';
import Input from './Input';

export default function AuthCard({ onLoginClick, onSignUpSuccess }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError('Tous les champs sont obligatoires');
      return;
    }
    
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }
    
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    
    if (!email.includes('@')) {
      setError('Veuillez entrer une adresse email valide');
      return;
    }

    setLoading(true);

    try {
      // Simuler l'inscription (remplacer par un appel API réel)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Enregistrement réussi
      setSuccess(true);
      
      // Créer les données utilisateur
      const userData = {
        id: Date.now(),
        name: `${firstName} ${lastName}`,
        email: email,
        role: 'student',
        joinDate: new Date().toISOString().split('T')[0],
        isAdmin: false
      };
      
      // Attendre un peu pour montrer le message de succès
      setTimeout(() => {
        if (onSignUpSuccess) {
          onSignUpSuccess(userData);
        }
      }, 1500);
      
    } catch (error) {
      console.error("Erreur lors de l'inscription:", error);
      setError("Une erreur est survenue lors de l'inscription. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="left">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 10, height: 10, background: '#2fb3ff', borderRadius: '50%' }}></div>
        <div style={{ color: '#cfefff' }}>Anywhere app.</div>
      </div>

      <div style={{ marginTop: 18 }}>
        <div className="muted">START FOR FREE</div>
        <h1 className="h1">
          Create new account<span style={{ color: '#2fb3ff' }}>.</span>
        </h1>
        <div className="muted" style={{ marginTop: 6 }}>
          Already a Member?{' '}
          <a 
            href="#" 
            style={{ color: '#2fb3ff', textDecoration: 'none', cursor: 'pointer' }}
            onClick={(e) => {
              e.preventDefault();
              if (onLoginClick) onLoginClick();
            }}
          >
            Log In
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Messages d'erreur/succès */}
          {error && (
            <div style={{
              padding: '10px',
              background: 'rgba(231, 76, 60, 0.1)',
              border: '1px solid rgba(231, 76, 60, 0.3)',
              borderRadius: '6px',
              color: '#e74c3c',
              fontSize: '14px'
            }}>
              {error}
            </div>
          )}
          
          {success && (
            <div style={{
              padding: '10px',
              background: 'rgba(46, 204, 113, 0.1)',
              border: '1px solid rgba(46, 204, 113, 0.3)',
              borderRadius: '6px',
              color: '#2ecc71',
              fontSize: '14px'
            }}>
              🎉 Inscription réussie ! Redirection en cours...
            </div>
          )}

          {/* Champs du formulaire */}
          <div className="form-row">
            <Input 
              placeholder="First name *" 
              value={firstName} 
              onChange={(e) => setFirstName(e.target.value)}
              disabled={loading || success}
            />
            <Input 
              placeholder="Last name *" 
              value={lastName} 
              onChange={(e) => setLastName(e.target.value)}
              disabled={loading || success}
            />
          </div>
          
          <Input 
            placeholder="Email *" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            disabled={loading || success}
          />
          
          <Input 
            placeholder="Password *" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading || success}
          />
          
          <Input 
            placeholder="Confirm password *" 
            type="password" 
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading || success}
          />

          <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
            <button 
              type="button" 
              className="btn btn-ghost"
              onClick={(e) => {
                e.preventDefault();
                if (onLoginClick) onLoginClick();
              }}
              disabled={loading || success}
            >
              Change to Login
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading || success}
              style={{
                opacity: (loading || success) ? 0.7 : 1,
                cursor: (loading || success) ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Creating account...' : 
               success ? 'Account created!' : 'Create account'}
            </button>
          </div>
        </div>
      </form>
      
      {/* Informations supplémentaires */}
      <div style={{ marginTop: 20, fontSize: '12px', color: 'rgba(255, 255, 255, 0.5)' }}>
        <p>💡 Votre compte vous donnera accès à :</p>
        <ul style={{ paddingLeft: '20px', marginTop: '5px' }}>
          <li>📚 Gestion de vos cours</li>
          <li>📅 Accès au calendrier académique</li>
          <li>📁 Stockage de documents personnels</li>
          <li>🤖 Assistant virtuel</li>
        </ul>
      </div>
    </div>
  );
}

// Styles CSS additionnels (à ajouter dans votre fichier CSS)
const styles = `
  .left {
    flex: 1;
    padding: 40px;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    color: white;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .muted {
    color: #94a3b8;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .h1 {
    font-size: 32px;
    font-weight: 700;
    margin: 10px 0 0 0;
    line-height: 1.2;
  }

  .form-row {
    display: flex;
    gap: 14px;
  }

  .btn {
    padding: 10px 24px;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    flex: 1;
  }

  .btn-primary {
    background: #2fb3ff;
    color: white;
  }

  .btn-primary:hover:not(:disabled) {
    background: #0ea5e9;
  }

  .btn-ghost {
    background: transparent;
    color: #94a3b8;
    border: 1px solid #334155;
  }

  .btn-ghost:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.05);
  }

  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  input {
    width: 100%;
    padding: 10px 14px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 6px;
    color: white;
    font-size: 14px;
    outline: none;
    transition: all 0.2s;
  }

  input:focus {
    border-color: #2fb3ff;
    box-shadow: 0 0 0 2px rgba(47, 179, 255, 0.2);
  }

  input:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// Ajouter les styles au document
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}