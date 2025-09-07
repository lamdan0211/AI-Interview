import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  LinearProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Paper,
  Avatar,
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  PlayArrow,
  Pause,
  Stop,
  Mic,
  MicOff,
  Videocam,
  VideocamOff,
  VolumeUp,
  VolumeOff,
  Fullscreen,
  Settings,
  Help,
  Warning,
  CheckCircle,
  Timer,
  Refresh,
} from '@mui/icons-material';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

const IntervieweeInterviewRoom: React.FC = () => {
  const navigate = useNavigate();
  const { interviewId } = useParams();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'real';
  const isPracticeMode = mode === 'practice';
  
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [showWarning, setShowWarning] = useState(false);
  const [deviceCheckPassed, setDeviceCheckPassed] = useState(false);
  const [showDeviceCheck, setShowDeviceCheck] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);
  const [candidateData, setCandidateData] = useState<any>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Mock questions
  const mockQuestions = [
    {
      id: 'q1',
      text: isPracticeMode 
        ? 'Hãy giới thiệu bản thân trong 2 phút (Practice)'
        : 'Hãy giới thiệu bản thân và kinh nghiệm làm việc của bạn',
      type: 'VIDEO',
      order: 1,
      timeLimit: isPracticeMode ? 120 : 120,
      required: true,
    },
    {
      id: 'q2',
      text: isPracticeMode
        ? 'Mô tả một dự án bạn đã làm gần đây (Practice)'
        : 'Bạn có kinh nghiệm gì với React và JavaScript?',
      type: 'VIDEO',
      order: 2,
      timeLimit: isPracticeMode ? 180 : 180,
      required: true,
    },
    {
      id: 'q3',
      text: isPracticeMode
        ? 'Giải thích cách bạn giải quyết vấn đề (Practice)'
        : 'Hãy giải thích cách bạn xử lý state management trong React',
      type: 'VIDEO',
      order: 3,
      timeLimit: isPracticeMode ? 240 : 240,
      required: true,
    },
  ];

  useEffect(() => {
    // Load candidate data from localStorage
    const storedData = localStorage.getItem('candidateData');
    if (storedData) {
      setCandidateData(JSON.parse(storedData));
    }
    
    setCurrentQuestion(mockQuestions[0]);
    setTimeRemaining(mockQuestions[0]?.timeLimit || 120);
  }, []);

  useEffect(() => {
    if (isRecording && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording, timeRemaining]);

  const handleDeviceCheck = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      setDeviceCheckPassed(true);
      setShowDeviceCheck(false);
    } catch (error) {
      console.error('Device access denied:', error);
      setShowWarning(true);
    }
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setIsPaused(false);
  };

  const handlePauseRecording = () => {
    setIsPaused(!isPaused);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    
    if (questionIndex < mockQuestions.length - 1) {
      setQuestionIndex(prev => prev + 1);
      setCurrentQuestion(mockQuestions[questionIndex + 1]);
      setTimeRemaining(mockQuestions[questionIndex + 1]?.timeLimit || 120);
    } else {
      handleFinishInterview();
    }
  };

  const handleTimeUp = () => {
    setIsRecording(false);
    setIsPaused(false);
    
    if (questionIndex < mockQuestions.length - 1) {
      setQuestionIndex(prev => prev + 1);
      setCurrentQuestion(mockQuestions[questionIndex + 1]);
      setTimeRemaining(mockQuestions[questionIndex + 1]?.timeLimit || 120);
    } else {
      handleFinishInterview();
    }
  };

  const handleFinishInterview = () => {
    if (isPracticeMode) {
      navigate('/interview/complete?mode=practice');
    } else {
      navigate('/interview/complete?mode=real');
    }
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleToggleVideo = () => {
    setIsVideoOn(!isVideoOn);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    if (!currentQuestion?.timeLimit) return 0;
    return ((currentQuestion.timeLimit - timeRemaining) / currentQuestion.timeLimit) * 100;
  };

  if (showDeviceCheck) {
    return (
      <Box sx={{ p: 3 }}>
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Videocam sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Device Check Required
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              We need to check your camera and microphone before starting the interview.
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={handleDeviceCheck}
              startIcon={<Videocam />}
            >
              Check Devices
            </Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

  if (showWarning) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          <Typography variant="h6">Device Access Required</Typography>
          <Typography>
            Please allow camera and microphone access to continue with the interview.
            You can enable this in your browser settings.
          </Typography>
        </Alert>
        <Button
          variant="contained"
          onClick={() => window.location.reload()}
        >
          Retry
        </Button>
      </Box>
    );
  }

  if (showInstructions) {
    return (
      <Box sx={{ p: 3 }}>
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom textAlign="center">
              {isPracticeMode ? 'Practice Session Instructions' : 'Interview Instructions'}
            </Typography>
            
            <Box display="flex" flexWrap="wrap" gap={3} sx={{ mt: 2 }}>
              <Box  >
                <Typography variant="h6" gutterBottom>
                  Before You Begin
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Ensure you have a stable internet connection" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Test your camera and microphone" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Find a quiet, well-lit environment" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Have your resume ready for reference" />
                  </ListItem>
                </List>
              </Box>
              
              <Box  >
                <Typography variant="h6" gutterBottom>
                  During the Interview
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Look directly at the camera when speaking" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Speak clearly and at a normal pace" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Answer questions completely and thoughtfully" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Use the pause button if you need a moment" />
                  </ListItem>
                </List>
              </Box>
            </Box>

            <Box textAlign="center" mt={4}>
              <Button
                variant="contained"
                size="large"
                onClick={() => setShowInstructions(false)}
                startIcon={<PlayArrow />}
              >
                {isPracticeMode ? 'Start Practice Session' : 'Begin Interview'}
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Paper sx={{ p: 2, borderRadius: 0 }}>
        <Box display="flex" flexWrap="wrap" alignItems="center" gap={2}>
          <Box flex={1} minWidth={200}>
            <Typography variant="h6">
              {isPracticeMode ? 'Practice Session' : 'AI Interview'} - Question {questionIndex + 1} of {mockQuestions.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {candidateData?.firstName} {candidateData?.lastName} • {isPracticeMode ? 'Practice Mode' : 'Real Interview'}
            </Typography>
          </Box>
          <Box>
            <Chip
              icon={<Timer />}
              label={formatTime(timeRemaining)}
              color={timeRemaining < 30 ? 'error' : 'primary'}
              variant="outlined"
            />
          </Box>
          <Box>
            <IconButton>
              <Settings />
            </IconButton>
            <IconButton>
              <Help />
            </IconButton>
          </Box>
        </Box>
      </Paper>

      <Box sx={{ flex: 1, display: 'flex' }}>
        {/* Main Content */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
          {/* Video Area */}
          <Card sx={{ flex: 1, mb: 2, position: 'relative' }}>
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {isVideoOn ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    style={{
                      width: '100%',
                      maxWidth: '600px',
                      height: 'auto',
                      borderRadius: '8px',
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: '100%',
                      maxWidth: '600px',
                      height: '300px',
                      backgroundColor: 'grey.200',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '8px',
                    }}
                  >
                    <VideocamOff sx={{ fontSize: 64, color: 'text.secondary' }} />
                  </Box>
                )}
              </Box>
              
              {/* Recording Indicator */}
              {isRecording && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    color: 'white',
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      backgroundColor: 'red',
                      borderRadius: '50%',
                      animation: 'pulse 1s infinite',
                    }}
                  />
                  <Typography variant="body2">
                    {isPaused ? 'PAUSED' : 'RECORDING'}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Question Area */}
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Question {questionIndex + 1}
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {currentQuestion?.text}
              </Typography>
              
              {/* Progress Bar */}
              <Box sx={{ mb: 2 }}>
                <LinearProgress
                  variant="determinate"
                  value={getProgressPercentage()}
                  sx={{ height: 8, borderRadius: 4 }}
                />
                <Typography variant="caption" color="text.secondary">
                  {formatTime(timeRemaining)} remaining
                </Typography>
              </Box>

              {/* Controls */}
              <Box display="flex" justifyContent="center" gap={2}>
                {!isRecording ? (
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<PlayArrow />}
                    onClick={handleStartRecording}
                    disabled={!deviceCheckPassed}
                  >
                    Start Recording
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="contained"
                      color={isPaused ? 'success' : 'warning'}
                      startIcon={isPaused ? <PlayArrow /> : <Pause />}
                      onClick={handlePauseRecording}
                    >
                      {isPaused ? 'Resume' : 'Pause'}
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      startIcon={<Stop />}
                      onClick={handleStopRecording}
                    >
                      Stop & Next
                    </Button>
                  </>
                )}
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Sidebar */}
        <Box sx={{ width: 300, p: 2 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Interview Controls
              </Typography>
              
              <Box display="flex" flexDirection="column" gap={2}>
                <Button
                  variant={isMuted ? 'outlined' : 'contained'}
                  startIcon={isMuted ? <MicOff /> : <Mic />}
                  onClick={handleToggleMute}
                  fullWidth
                >
                  {isMuted ? 'Unmute' : 'Mute'}
                </Button>
                
                <Button
                  variant={isVideoOn ? 'outlined' : 'contained'}
                  startIcon={isVideoOn ? <Videocam /> : <VideocamOff />}
                  onClick={handleToggleVideo}
                  fullWidth
                >
                  {isVideoOn ? 'Turn Off Video' : 'Turn On Video'}
                </Button>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6" gutterBottom>
                Questions Progress
              </Typography>
              <List dense>
                {mockQuestions.map((question, index) => (
                  <ListItem key={question.id}>
                    <ListItemText
                      primary={`Question ${index + 1}`}
                      secondary={question.text.substring(0, 50) + '...'}
                    />
                    {index < questionIndex && (
                      <CheckCircle color="success" />
                    )}
                    {index === questionIndex && (
                      <CircularProgress size={20} />
                    )}
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </Box>
  );
};

export default IntervieweeInterviewRoom;
