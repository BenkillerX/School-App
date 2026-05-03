import  { useState } from 'react'
import { auth } from '../../config/firebase';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { db, provider} from '../../config/firebase';
import { setDoc, doc, serverTimestamp} from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import './SignUp.css';
import { toast } from 'react-toastify';
const SignUp = () => {
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [emailLoading, setEmailLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const navigate = useNavigate()
    const SigninWithEmail = async (e) => {
        e.preventDefault();
        if (!userName || !email || !password) {
            alert("Please fill in all fields.");
            return;
        }
       try {
        setEmailLoading(true);
        const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
        const { user } = userCredentials;
            const userProfile = {
            uid: user.uid,
            userName: userName.trim(),
            FirstLetter: userName.trim().charAt(0).toUpperCase(),
            email: email.toLowerCase(),
            role: 'student',
            provider: 'email',
            createdAt:serverTimestamp()
            }

            await setDoc(doc(db, 'schoolusers', user.uid), userProfile);
            setUserName('');
            setEmail('');
            setPassword('');
            toast.success("🎉 signed up successfully!");
            navigate('/')
       } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
           toast.error("Email already in use");
           setError("Email already in use");
        } else {
            toast.error("Something went wrong. Check your internet connection.");
        }
        console.error("Error signing up:", error);
       }finally{
        setEmailLoading(false);
       }
      };

      const SignUpWithGoogle = async () => {
        try {
          setGoogleLoading(true);
          const userCredentials = await signInWithPopup(auth, provider)
          const {user} = userCredentials;
          console.log(user);
          
        const userProfile = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || user.email.split('@')[0],
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        provider: 'google',
        role: 'student'
      }
          await setDoc(doc(db, "schoolusers", user.uid), userProfile, {merge: true})
          toast.success("🎉 Signed in with Google successfully!");
          navigate('/')
        } catch (error) {
       toast.error(error.message)
        console.error("Error signing up:", error);
       }finally{
        setGoogleLoading(false);
       }
        
      }

      
  return (
    <section className='signUpSection'>
      <form className='sigUpForm'>
        <div>
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" name="username" required value={userName} onChange={(e) => setUserName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <div className="password-container">
            <input type={showPassword ? "text" : "password"} id="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="eye-icon">
              {showPassword ? (
                <svg viewBox="0 0 24 24">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                  <line x1="1" y1="1" x2="23" y2="23" stroke="#666" strokeWidth="2"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                </svg>
              )}
            </button>
          </div>
        </div>
        <button 
        type="button" 
        onClick={SigninWithEmail} 
        className={`signup-button-email ${emailLoading ? 'loading' : ''}`}
        disabled={emailLoading}
        >

        {emailLoading ? 'Signing Up...' : 'Sign Up'}
        </button>
        <div className='signUpWIthEmail'>
      <button 
      onClick={SignUpWithGoogle} 
      className={`signup-button signup-button-google ${googleLoading ? 'loading' : ''}`} 
      disabled={googleLoading}
      >

          <svg className="google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Sign Up with Google
        </button>

      </div>
      </form>
      {error && <p className='error-message'>{error}</p> }
      
    </section>
  )
}

export default SignUp
