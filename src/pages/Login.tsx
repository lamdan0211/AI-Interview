import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Link,
  Alert,
  Divider,
  InputAdornment,
  IconButton,
  Paper,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Business,
  VideoCall,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [formData, setFormData] = useState({
    email: 'admin@ai-interviewer.com',
    password: 'admin123',
    companyName: 'AI Interviewer Demo',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isSignUp && !formData.companyName) {
      setError('Company name is required for sign up');
      return;
    }

    try {
      // Mock login/signup logic
      const mockUser = {
        id: '1',
        email: formData.email,
        firstName: 'Admin',
        lastName: 'User',
        avatar: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockOrganization = {
        id: '1',
        name: formData.companyName || 'My Organization',
        logo: '',
        domain: '',
        settings: {
          branding: {
            logo: '',
            primaryColor: '#1976d2',
            secondaryColor: '#dc004e',
          },
          domain: '',
          privacy: {
            retentionPolicy: 90,
            consentRequired: true,
          },
          language: 'Vietnamese',
          timezone: 'Asia/Ho_Chi_Minh',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      login(mockUser, mockOrganization);
      navigate('/dashboard');
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    }
  };

  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@ai-interviewer.com',
      password: 'demo123',
      companyName: 'Demo Company',
    });
    handleSubmit(new Event('submit') as any);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        p: 2,
      }}
    >
      <Card sx={{ maxWidth: 500, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Box textAlign="center" mb={4}>
            <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
              <VideoCall sx={{ fontSize: 48, color: 'primary.main', mr: 1 }} />
              <Typography variant="h4" component="h1" fontWeight="bold">
                AI Interviewer
              </Typography>
            </Box>
            <Typography variant="body1" color="text.secondary">
              {isSignUp 
                ? 'Create your account to get started with AI-powered interviews'
                : 'Sign in to your account to continue'
              }
            </Typography>
          </Box>

          {/* Demo Account Info */}
          <Paper sx={{ p: 2, mb: 3, bgcolor: 'primary.50', border: '1px solid', borderColor: 'primary.200' }}>
            <Typography variant="h6" gutterBottom color="primary">
              🚀 Demo Account
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Use these credentials to login instantly:
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Typography variant="body2">
                <strong>Email:</strong> admin@ai-interviewer.com
              </Typography>
              <Typography variant="body2">
                <strong>Password:</strong> admin123
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="small"
              onClick={handleDemoLogin}
              sx={{ mt: 2 }}
            >
              Login with Demo Account
            </Button>
          </Paper>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <Box display="flex" flexDirection="column" gap={3}>
              {isSignUp && (
                <TextField
                  fullWidth
                  label="Company Name"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Business />
                      </InputAdornment>
                    ),
                  }}
                  required
                />
              )}

              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email />
                    </InputAdornment>
                  ),
                }}
                required
              />

              <TextField
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                required
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ py: 1.5 }}
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </Button>

              <Divider>
                <Typography variant="body2" color="text.secondary">
                  OR
                </Typography>
              </Divider>

              <Button
                fullWidth
                variant="outlined"
                size="large"
                sx={{ py: 1.5 }}
              >
                Continue with Google
              </Button>

              <Box textAlign="center">
                <Typography variant="body2" color="text.secondary">
                  {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                  <Link
                    component="button"
                    variant="body2"
                    onClick={() => setIsSignUp(!isSignUp)}
                    sx={{ ml: 1 }}
                  >
                    {isSignUp ? 'Sign In' : 'Sign Up'}
                  </Link>
                </Typography>
              </Box>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
