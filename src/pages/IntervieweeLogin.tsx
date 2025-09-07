import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Alert,
  Divider,
  InputAdornment,
  IconButton,
  Paper,
  Chip,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  VideoCall,
  Person,
  PlayArrow,
  Help,
} from '@mui/icons-material';
import { useNavigate, useSearchParams } from 'react-router-dom';

const IntervieweeLogin: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const interviewId = searchParams.get('id');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isPracticeMode, setIsPracticeMode] = useState(false);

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

    if (!formData.firstName || !formData.lastName || !formData.email) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Mock candidate login/registration
      const candidateData = {
        ...formData,
        interviewId,
        mode: isPracticeMode ? 'practice' : 'real',
      };

      // Store candidate data (in real app, this would be sent to API)
      localStorage.setItem('candidateData', JSON.stringify(candidateData));
      
      // Navigate to interview room
      navigate(`/interview/${interviewId}?mode=${isPracticeMode ? 'practice' : 'real'}`);
    } catch (err) {
      setError('Failed to start interview. Please try again.');
    }
  };

  const handlePracticeMode = () => {
    setIsPracticeMode(true);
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
      <Card sx={{ maxWidth: 600, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Box textAlign="center" mb={4}>
            <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
              <VideoCall sx={{ fontSize: 48, color: 'primary.main', mr: 1 }} />
              <Typography variant="h4" component="h1" fontWeight="bold">
                AI Interview
              </Typography>
            </Box>
            <Typography variant="body1" color="text.secondary" mb={2}>
              Welcome to your AI-powered interview session
            </Typography>
            {interviewId && (
              <Chip
                label={`Interview ID: ${interviewId}`}
                color="primary"
                variant="outlined"
              />
            )}
          </Box>

          {/* Practice Mode Option */}
          {!isPracticeMode && (
            <Paper sx={{ p: 3, mb: 3, bgcolor: 'primary.50' }}>
              <Box textAlign="center">
                <Typography variant="h6" gutterBottom>
                  New to AI Interviews?
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Try our practice mode to get familiar with the platform before your real interview.
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<PlayArrow />}
                  onClick={handlePracticeMode}
                >
                  Start Practice Session
                </Button>
              </Box>
            </Paper>
          )}

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <Box display="flex" flexWrap="wrap" gap={3}>
              <Box >
                <Typography variant="h6" gutterBottom>
                  {isPracticeMode ? 'Practice Session' : 'Interview Information'}
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  {isPracticeMode 
                    ? 'Enter your details to start a practice session'
                    : 'Please provide your information to begin the interview'
                  }
                </Typography>
              </Box>

              <Box  >
                <TextField
                  fullWidth
                  label="First Name"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person />
                      </InputAdornment>
                    ),
                  }}
                  required
                />
              </Box>

              <Box  >
                <TextField
                  fullWidth
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  required
                />
              </Box>

              <Box >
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
              </Box>

              <Box >
                <TextField
                  fullWidth
                  label="Phone Number (Optional)"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+84 123 456 789"
                />
              </Box>

              <Box >
                <Divider>
                  <Typography variant="body2" color="text.secondary">
                    IMPORTANT
                  </Typography>
                </Divider>
              </Box>

              <Box >
                <Alert severity="info">
                  <Typography variant="body2">
                    <strong>Before you begin:</strong>
                  </Typography>
                  <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
                    <li>Ensure you have a stable internet connection</li>
                    <li>Test your camera and microphone</li>
                    <li>Find a quiet, well-lit environment</li>
                    <li>Have your resume ready for reference</li>
                  </ul>
                </Alert>
              </Box>

              <Box >
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  sx={{ py: 1.5 }}
                >
                  {isPracticeMode ? 'Start Practice Session' : 'Begin Interview'}
                </Button>
              </Box>

              {isPracticeMode && (
                <Box flex={1} minWidth={200}>
                  <Button
                    variant="text"
                    onClick={() => setIsPracticeMode(false)}
                  >
                    Back to Real Interview
                  </Button>
                </Box>
              )}

              <Box flex={1} minWidth={200}>
                <Button
                  variant="text"
                  startIcon={<Help />}
                  onClick={() => {
                    // Open help dialog or navigate to help page
                  }}
                >
                  Need Help?
                </Button>
              </Box>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default IntervieweeLogin;
