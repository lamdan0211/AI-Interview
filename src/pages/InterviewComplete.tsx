import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip,
  Paper,
  Rating,
  LinearProgress,
} from '@mui/material';
import {
  CheckCircle,
  VideoCall,
  Assessment,
  Download,
  Share,
  Home,
  Refresh,
  Star,
  StarBorder,
} from '@mui/icons-material';
import { useNavigate, useSearchParams } from 'react-router-dom';

const InterviewComplete: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'real';
  const isPracticeMode = mode === 'practice';
  const [candidateData, setCandidateData] = useState<any>(null);
  const [interviewData, setInterviewData] = useState<any>(null);

  useEffect(() => {
    // Load candidate data from localStorage
    const storedData = localStorage.getItem('candidateData');
    if (storedData) {
      setCandidateData(JSON.parse(storedData));
    }

    // Mock interview completion data
    setInterviewData({
      duration: 25,
      questionsAnswered: 3,
      totalQuestions: 3,
      overallScore: isPracticeMode ? null : 8.5,
      feedback: isPracticeMode ? null : [
        'Strong technical knowledge demonstrated',
        'Clear communication skills',
        'Good problem-solving approach',
        'Could improve on time management',
      ],
      nextSteps: isPracticeMode 
        ? ['Try the real interview when ready', 'Review your answers', 'Practice more questions']
        : ['Your interview has been submitted', 'Results will be reviewed', 'You will be contacted within 2-3 business days'],
    });
  }, [isPracticeMode]);

  const handleRetake = () => {
    if (isPracticeMode) {
      navigate(`/interview/${candidateData?.interviewId}?mode=practice`);
    } else {
      navigate(`/interview/${candidateData?.interviewId}`);
    }
  };

  const handleGoHome = () => {
    navigate('/');
  };

  const handleDownloadReport = () => {
    // Handle download logic
    console.log('Downloading report...');
  };

  const handleShareResults = () => {
    // Handle share logic
    console.log('Sharing results...');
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
      <Card sx={{ maxWidth: 800, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Box textAlign="center" mb={4}>
            <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
              {isPracticeMode ? (
                <Refresh sx={{ fontSize: 48, color: 'primary.main', mr: 1 }} />
              ) : (
                <CheckCircle sx={{ fontSize: 48, color: 'success.main', mr: 1 }} />
              )}
              <Typography variant="h4" component="h1" fontWeight="bold">
                {isPracticeMode ? 'Practice Session Complete' : 'Interview Complete'}
              </Typography>
            </Box>
            <Typography variant="body1" color="text.secondary">
              {isPracticeMode 
                ? 'Great job! You\'ve completed your practice session.'
                : 'Thank you for completing the interview. Your responses have been recorded.'
              }
            </Typography>
          </Box>

          {/* Interview Summary */}
          <Box display="flex" flexWrap="wrap" gap={3} mb={4}>
            <Box  >
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Session Summary
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon>
                        <VideoCall color="primary" />
                      </ListItemIcon>
                      <ListItemText
                        primary="Duration"
                        secondary={`${interviewData?.duration} minutes`}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <Assessment color="primary" />
                      </ListItemIcon>
                      <ListItemText
                        primary="Questions Answered"
                        secondary={`${interviewData?.questionsAnswered}/${interviewData?.totalQuestions}`}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircle color="success" />
                      </ListItemIcon>
                      <ListItemText
                        primary="Status"
                        secondary={isPracticeMode ? 'Practice Complete' : 'Submitted for Review'}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Box>

            <Box  >
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {isPracticeMode ? 'Practice Results' : 'Interview Results'}
                  </Typography>
                  {isPracticeMode ? (
                    <Box>
                      <Typography variant="body2" color="text.secondary" mb={2}>
                        This was a practice session. No scoring is provided.
                      </Typography>
                      <Alert severity="info">
                        Practice sessions help you get familiar with the platform.
                        Try the real interview when you're ready!
                      </Alert>
                    </Box>
                  ) : (
                    <Box>
                      <Box display="flex" alignItems="center" gap={2} mb={2}>
                        <Rating
                          value={interviewData?.overallScore / 2}
                          precision={0.1}
                          size="large"
                          readOnly
                        />
                        <Typography variant="h4">
                          {interviewData?.overallScore}/10
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Overall Performance Score
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Feedback Section */}
          {!isPracticeMode && interviewData?.feedback && (
            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Feedback & Insights
                </Typography>
                <List>
                  {interviewData.feedback.map((item: string, index: number) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <Star color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          )}

          {/* Next Steps */}
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Next Steps
              </Typography>
              <List>
                {interviewData?.nextSteps.map((step: string, index: number) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircle color="success" />
                    </ListItemIcon>
                    <ListItemText primary={step} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Box display="flex" justifyContent="center" gap={2} flexWrap="wrap">
            {isPracticeMode ? (
              <>
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleRetake}
                  startIcon={<Refresh />}
                >
                  Try Again
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleGoHome}
                  startIcon={<Home />}
                >
                  Go to Real Interview
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleDownloadReport}
                  startIcon={<Download />}
                >
                  Download Report
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleShareResults}
                  startIcon={<Share />}
                >
                  Share Results
                </Button>
                <Button
                  variant="text"
                  size="large"
                  onClick={handleGoHome}
                  startIcon={<Home />}
                >
                  Go Home
                </Button>
              </>
            )}
          </Box>

          {/* Additional Information */}
          <Box mt={4} textAlign="center">
            <Typography variant="body2" color="text.secondary">
              {isPracticeMode 
                ? 'Practice sessions are not scored and are for familiarization only.'
                : 'Your interview has been successfully submitted. We will review your responses and get back to you soon.'
              }
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default InterviewComplete;
