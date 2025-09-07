// AuthForm.jsx
import React from 'react';
import supabase from './supabaseclient';
import './login.css';
import { withNavigation } from './withNavigation';
const GOOGLE_ICON = "https://www.svgrepo.com/show/475656/google-color.svg";

class AuthForm extends React.Component {
  state = {
    action: 'login',
    email: '',
    password: '',
    name: '', // Add name to state
    loading: false,
    error: null,
  };

  handleActionChange = (newAction: string) => {
    this.setState({ action: newAction, error: null });
  };

  handleInputChange = (e: { target: { name: any; value: any; }; }) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = async (e: { preventDefault: () => void; }) => {
  e.preventDefault();
  this.setState({ loading: true, error: null });


  try {
    if (this.state.action === 'signup') {
      const response = await fetch('http://localhost:3001/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: this.state.email,
          password: this.state.password,
          name: this.state.name
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Signup failed');
      // Switch to login mode after successful signup
      this.setState({
        action: 'login',
        email: '',
        password: '',
        name: '',
        error: 'Signup successful! Please log in.' // Optional: show message
      });
      return;
    } else {
      const response = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: this.state.email,
          password: this.state.password
        })
      });
      const result = await response.json();
      console.log("result--->",result)
        if (result) {
        localStorage.setItem('token', result.session.access_token);
        localStorage.setItem('email', JSON.stringify(result.user.email));
        localStorage.setItem('profile', JSON.stringify(result.user));
        }
      if(response) {
      
        this.props.navigate('/home/createProfile');
      }
      if (!response.ok) throw new Error(result.error || 'Login failed');
      // Optionally: Redirect or store session
    }
  } catch (error:any) {
    this.setState({ error: error.message || String(error) });
  } finally {
    this.setState({ loading: false });
  }
};

  handleGoogleSignIn = async () => {
    this.setState({ loading: true, error: null });
    try {
      await supabase.auth.signInWithOAuth({ provider: 'google' });
      // Supabase will redirect on success
    } catch (error:any) {
      this.setState({ error: error.message || String(error) });
    } finally {
      this.setState({ loading: false });
    }
  };

  render() {
    const { action, email, password, name, loading, error } = this.state;
    return (
      <div className="auth-container">
        <div className="auth-title">{action === 'login' ? 'Login' : 'Sign Up'}</div>
        <form className="auth-form" onSubmit={this.handleSubmit} autoComplete="off">
          <input
            className="auth-input"
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleInputChange}
            required
            disabled={loading}
            autoFocus
          />
          <input
            className="auth-input"
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={this.handleInputChange}
            required
            disabled={loading}
          />
          {action === 'signup' && (
            <input
              className="auth-input"
              type="text"
              name="name"
              placeholder="Full Name"
              value={name}
              onChange={this.handleInputChange}
              required
              disabled={loading}
            />
          )}
          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? 'Processing...' : action === 'login' ? 'Login' : 'Sign Up'}
          </button>
          {error && <div style={{ color: '#e53e3e', marginTop: 8, textAlign: 'center' }}>{error}</div>}
        </form>
        <div className="auth-divider">or</div>
        <button className="google-btn" onClick={this.handleGoogleSignIn} disabled={loading}>
          <img src={GOOGLE_ICON} alt="Google" width={20} height={20} />
          {action === 'login' ? 'Login with Google' : 'Sign up with Google'}
        </button>
        <div className="auth-switch">
          {action === 'login' ? "Don't have an account?" : "Already have an account?"}
          <a
            onClick={() => this.handleActionChange(action === 'login' ? 'signup' : 'login')}
            style={{ marginLeft: 5, cursor: 'pointer' }}
          >
            {action === 'login' ? 'Sign Up' : 'Login'}
          </a>
        </div>
      </div>
    );
  }
}

export default withNavigation(AuthForm);
