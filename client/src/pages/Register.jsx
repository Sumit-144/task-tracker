import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/auth';
import { registerSchema } from '../schemas/authSchema.jsx';
import { z } from 'zod';
import AuthLayout from '../components/AuthLayout';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
    if (apiError) setApiError('');
  };

  const validate = () => {
    try {
      registerSchema.parse(formData);
      setErrors({});
      return true;
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors = {};
        err.issues.forEach((error) => {
          fieldErrors[error.path[0]] = error.message;
        });
        setErrors(fieldErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const { confirmPassword, ...userData } = formData;
      const data = await register(userData);
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <AuthLayout
      heading={`Start\norganising.`}
      subheading="Create your account and take control of your projects from day one."
    >
      <div className="space-y-8">
        <div>
          <h2
            className="text-3xl font-semibold text-slate-800"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            Create account
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Already have one?{' '}
            <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className={`auth-input w-full px-4 py-3 rounded-xl border text-slate-800 text-sm bg-white placeholder-slate-400
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all
                ${errors.name ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200 hover:border-slate-300'}`}
              placeholder="Sumit Sharma"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={`auth-input w-full px-4 py-3 rounded-xl border text-slate-800 text-sm bg-white placeholder-slate-400
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all
                ${errors.email ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200 hover:border-slate-300'}`}
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              className={`auth-input w-full px-4 py-3 rounded-xl border text-slate-800 text-sm bg-white placeholder-slate-400
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all
                ${errors.password ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200 hover:border-slate-300'}`}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1.5">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-1.5">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              className={`auth-input w-full px-4 py-3 rounded-xl border text-slate-800 text-sm bg-white placeholder-slate-400
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all
                ${errors.confirmPassword ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200 hover:border-slate-300'}`}
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1.5">{errors.confirmPassword}</p>}
          </div>

          {apiError && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
              {apiError}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800
              text-white text-sm font-medium rounded-xl transition-colors duration-150
              focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Create account
          </button>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Register;