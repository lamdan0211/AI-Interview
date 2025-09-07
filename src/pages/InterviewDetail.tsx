import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Tooltip,
  Rating,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Tabs,
  Tab,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  PlayArrow,
  Share,
  Delete,
  QuestionAnswer,
  Schedule,
  Language,
  Person,
  Assessment,
  VideoCall,
  People,
  Email,
  Send,
  Visibility,
  Download,
  MoreVert,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { InterviewTemplate, InterviewStatus, QuestionType, Question, Verdict } from '../types';

interface Submission {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  status: InterviewStatus;
  score?: number;
  verdict?: Verdict;
  duration: number;
  completedAt?: Date;
  createdAt: Date;
  attempts: number;
  language: string;
}

interface Invitation {
  id: string;
  candidateEmail: string;
  candidateName?: string;
  status: 'pending' | 'sent' | 'accepted' | 'expired';
  sentAt: Date;
  expiresAt: Date;
  interviewLink: string;
}

const InterviewDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [interview, setInterview] = useState<InterviewTemplate | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [inviteEmail, setInviteEmail] = useState('');

  // Mock data - in real app, this would be fetched from API
  const mockInterviews: InterviewTemplate[] = [
    {
      id: '1',
      name: 'Frontend Developer Interview',
      description: 'Comprehensive interview for frontend developer position',
      duration: 60,
      language: 'English',
      questions: [
        {
          id: 'q1',
          text: 'Explain the difference between let, const, and var in JavaScript',
          type: QuestionType.TEXT,
          order: 1,
          timeLimit: 300,
          required: true,
        },
        {
          id: 'q2',
          text: 'How would you optimize a React component for performance?',
          type: QuestionType.VIDEO,
          order: 2,
          timeLimit: 600,
          required: true,
        },
        {
          id: 'q3',
          text: 'Describe your experience with state management in React',
          type: QuestionType.TEXT,
          order: 3,
          timeLimit: 480,
          required: true,
        },
      ],
      evaluationCriteria: [
        {
          id: 'criteria1',
          name: 'Technical knowledge',
          description: 'Understanding of frontend technologies',
          weight: 40,
          rubric: [],
        },
        {
          id: 'criteria2',
          name: 'Problem-solving skills',
          description: 'Ability to solve complex problems',
          weight: 30,
          rubric: [],
        },
        {
          id: 'criteria3',
          name: 'Communication',
          description: 'Clear and effective communication',
          weight: 20,
          rubric: [],
        },
        {
          id: 'criteria4',
          name: 'Code quality',
          description: 'Writing clean and maintainable code',
          weight: 10,
          rubric: [],
        },
      ],
      organizationId: 'org1',
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-15'),
    },
  ];

  const mockSubmissions: Submission[] = [
    {
      id: '1',
      candidateId: 'c1',
      candidateName: 'Nguyễn Văn A',
      candidateEmail: 'nguyenvana@email.com',
      status: InterviewStatus.COMPLETED,
      score: 8.5,
      verdict: Verdict.HIRE,
      duration: 25,
      completedAt: new Date('2024-01-15T10:30:00Z'),
      createdAt: new Date('2024-01-15T10:00:00Z'),
      attempts: 1,
      language: 'Vietnamese',
    },
    {
      id: '2',
      candidateId: 'c2',
      candidateName: 'Trần Thị B',
      candidateEmail: 'tranthib@email.com',
      status: InterviewStatus.COMPLETED,
      score: 7.2,
      verdict: Verdict.NO_HIRE,
      duration: 30,
      completedAt: new Date('2024-01-14T15:45:00Z'),
      createdAt: new Date('2024-01-14T15:15:00Z'),
      attempts: 2,
      language: 'English',
    },
    {
      id: '3',
      candidateId: 'c3',
      candidateName: 'Lê Văn C',
      candidateEmail: 'levanc@email.com',
      status: InterviewStatus.IN_PROGRESS,
      duration: 15,
      createdAt: new Date('2024-01-16T09:00:00Z'),
      attempts: 1,
      language: 'Vietnamese',
    },
  ];

  const mockInvitations: Invitation[] = [
    {
      id: '1',
      candidateEmail: 'candidate1@email.com',
      candidateName: 'Phạm Thị D',
      status: 'accepted',
      sentAt: new Date('2024-01-10T09:00:00Z'),
      expiresAt: new Date('2024-01-17T09:00:00Z'),
      interviewLink: 'https://ai-interviewer.com/interview/login?id=1',
    },
    {
      id: '2',
      candidateEmail: 'candidate2@email.com',
      candidateName: 'Hoàng Văn E',
      status: 'sent',
      sentAt: new Date('2024-01-12T14:30:00Z'),
      expiresAt: new Date('2024-01-19T14:30:00Z'),
      interviewLink: 'https://ai-interviewer.com/interview/login?id=1',
    },
    {
      id: '3',
      candidateEmail: 'candidate3@email.com',
      status: 'pending',
      sentAt: new Date('2024-01-14T11:15:00Z'),
      expiresAt: new Date('2024-01-21T11:15:00Z'),
      interviewLink: 'https://ai-interviewer.com/interview/login?id=1',
    },
  ];

  useEffect(() => {
    // Find interview by ID
    const foundInterview = mockInterviews.find(interview => interview.id === id);
    if (foundInterview) {
      setInterview(foundInterview);
    }
  }, [id]);

  const handleBack = () => {
    navigate('/interviews');
  };

  const handleEdit = () => {
    setEditDialogOpen(true);
  };

  const handleShare = () => {
    setShareDialogOpen(true);
  };

  const handleInvite = () => {
    setInviteDialogOpen(true);
  };

  const handleStartInterview = () => {
    if (interview) {
      navigate(`/interviews/${interview.id}/start`);
    }
  };

  const handleDelete = () => {
    // Handle delete logic
    navigate('/interviews');
  };

  const handleSendInvitation = () => {
    // Handle send invitation logic
    console.log('Sending invitation to:', inviteEmail);
    setInviteEmail('');
    setInviteDialogOpen(false);
  };

  const getQuestionTypeText = (type: QuestionType) => {
    switch (type) {
      case QuestionType.TEXT:
        return 'Text';
      case QuestionType.MULTIPLE_CHOICE:
        return 'Multiple Choice';
      case QuestionType.VIDEO:
        return 'Video';
      case QuestionType.AUDIO:
        return 'Audio';
      default:
        return 'Other';
    }
  };

  const getQuestionTypeColor = (type: QuestionType) => {
    switch (type) {
      case QuestionType.TEXT:
        return 'primary';
      case QuestionType.MULTIPLE_CHOICE:
        return 'secondary';
      case QuestionType.VIDEO:
        return 'success';
      case QuestionType.AUDIO:
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusColor = (status: InterviewStatus) => {
    switch (status) {
      case InterviewStatus.COMPLETED:
        return 'success';
      case InterviewStatus.IN_PROGRESS:
        return 'warning';
      case InterviewStatus.PENDING:
        return 'info';
      case InterviewStatus.CANCELLED:
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: InterviewStatus) => {
    switch (status) {
      case InterviewStatus.COMPLETED:
        return 'Completed';
      case InterviewStatus.IN_PROGRESS:
        return 'In Progress';
      case InterviewStatus.PENDING:
        return 'Pending';
      case InterviewStatus.CANCELLED:
        return 'Cancelled';
      default:
        return 'Unknown';
    }
  };

  const getVerdictColor = (verdict?: Verdict) => {
    switch (verdict) {
      case Verdict.STRONG_HIRE:
        return 'success';
      case Verdict.HIRE:
        return 'success';
      case Verdict.NO_HIRE:
        return 'error';
      case Verdict.STRONG_NO_HIRE:
        return 'error';
      default:
        return 'default';
    }
  };

  const getVerdictText = (verdict?: Verdict) => {
    switch (verdict) {
      case Verdict.STRONG_HIRE:
        return 'Strong Hire';
      case Verdict.HIRE:
        return 'Hire';
      case Verdict.NO_HIRE:
        return 'No Hire';
      case Verdict.STRONG_NO_HIRE:
        return 'Strong No Hire';
      default:
        return 'Pending';
    }
  };

  const getInvitationStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'success';
      case 'sent':
        return 'info';
      case 'pending':
        return 'warning';
      case 'expired':
        return 'error';
      default:
        return 'default';
    }
  };

  if (!interview) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography variant="h6">Interview not found</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={handleBack} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Box flex={1}>
          <Typography variant="h4" component="h1">
            {interview.name}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {interview.description}
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            startIcon={<Edit />}
            onClick={handleEdit}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            startIcon={<Share />}
            onClick={handleShare}
          >
            Share
          </Button>
          <Button
            variant="contained"
            startIcon={<PlayArrow />}
            onClick={handleStartInterview}
          >
            Start Interview
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="Overview" />
          <Tab label="Submissions" />
          <Tab label="Invitations" />
        </Tabs>
      </Card>

      {tabValue === 0 && (
        <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3}>
          {/* Interview Overview */}
          <Box flex={2}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Interview Overview
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={2} sx={{ mt: 1 }}>
                  <Box display="flex" alignItems="center" gap={1} minWidth={200}>
                    <Schedule color="primary" />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Duration
                      </Typography>
                      <Typography variant="h6">
                        {interview.duration} min
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1} minWidth={200}>
                    <Language color="primary" />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Language
                      </Typography>
                      <Typography variant="h6">
                        {interview.language}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1} minWidth={200}>
                    <QuestionAnswer color="primary" />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Questions
                      </Typography>
                      <Typography variant="h6">
                        {interview.questions.length}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1} minWidth={200}>
                    <Assessment color="primary" />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Criteria
                      </Typography>
                      <Typography variant="h6">
                        {interview.evaluationCriteria.length}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Questions */}
            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Questions ({interview.questions.length})
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Question</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Time Limit</TableCell>
                        <TableCell>Required</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {interview.questions.map((question, index) => (
                        <TableRow key={question.id}>
                          <TableCell>
                            <Typography variant="body2">
                              {index + 1}. {question.text}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={getQuestionTypeText(question.type)}
                              color={getQuestionTypeColor(question.type) as any}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            {question.timeLimit ? `${Math.floor(question.timeLimit / 60)} min ${question.timeLimit % 60}s` : 'No limit'}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={question.required ? 'Yes' : 'No'}
                              color={question.required ? 'success' : 'default'}
                              size="small"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Box>

          {/* Sidebar */}
          <Box flex={1} minWidth={300}>
            {/* Evaluation Criteria */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Evaluation Criteria
                </Typography>
                <List dense>
                  {interview.evaluationCriteria.map((criteria) => (
                    <ListItem key={criteria.id}>
                      <ListItemIcon>
                        <Assessment color="primary" />
                      </ListItemIcon>
                      <ListItemText 
                        primary={criteria.name}
                        secondary={`${criteria.weight}% - ${criteria.description}`}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>

            {/* Interview Stats */}
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Interview Statistics
                </Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Total Questions:
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      {interview.questions.length}
                    </Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Total Duration:
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      {interview.duration} minutes
                    </Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Created:
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      {interview.createdAt.toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Last Updated:
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      {interview.updatedAt.toLocaleDateString()}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      )}

      {tabValue === 1 && (
        <Box>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h6">
              Submissions ({mockSubmissions.length})
            </Typography>
            <Button
              variant="outlined"
              startIcon={<People />}
              onClick={handleInvite}
            >
              Invite Candidates
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Candidate</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Verdict</TableCell>
                  <TableCell>Duration</TableCell>
                  <TableCell>Completed</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockSubmissions.map((submission) => (
                  <TableRow key={submission.id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar>
                          {submission.candidateName.split(' ').map(n => n[0]).join('')}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="medium">
                            {submission.candidateName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {submission.candidateEmail}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusText(submission.status)}
                        color={getStatusColor(submission.status) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {submission.score ? (
                        <Box display="flex" alignItems="center" gap={1}>
                          <Rating
                            value={submission.score / 2}
                            precision={0.1}
                            size="small"
                            readOnly
                          />
                          <Typography variant="body2">
                            {submission.score}/10
                          </Typography>
                        </Box>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          Pending
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {submission.verdict ? (
                        <Chip
                          label={getVerdictText(submission.verdict)}
                          color={getVerdictColor(submission.verdict) as any}
                          size="small"
                        />
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          Pending
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {submission.duration} min
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {submission.completedAt ? (
                        <Typography variant="body2">
                          {submission.completedAt.toLocaleDateString()}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          In Progress
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="View Details">
                        <IconButton size="small">
                          <Visibility />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Download">
                        <IconButton size="small">
                          <Download />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {tabValue === 2 && (
        <Box>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h6">
              Invitations ({mockInvitations.length})
            </Typography>
            <Button
              variant="contained"
              startIcon={<Send />}
              onClick={handleInvite}
            >
              Send Invitation
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Candidate</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Sent At</TableCell>
                  <TableCell>Expires At</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockInvitations.map((invitation) => (
                  <TableRow key={invitation.id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar>
                          {invitation.candidateName ? 
                            invitation.candidateName.split(' ').map(n => n[0]).join('') :
                            invitation.candidateEmail.charAt(0).toUpperCase()
                          }
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="medium">
                            {invitation.candidateName || 'Unknown'}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {invitation.candidateEmail}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={invitation.status.charAt(0).toUpperCase() + invitation.status.slice(1)}
                        color={getInvitationStatusColor(invitation.status) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {invitation.sentAt.toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {invitation.expiresAt.toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="Resend">
                        <IconButton size="small">
                          <Send />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Copy Link">
                        <IconButton size="small">
                          <Share />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {/* Edit Dialog */}
      <Dialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Edit Interview</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Edit functionality will be implemented here.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>
            Cancel
          </Button>
          <Button variant="contained">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Share Dialog */}
      <Dialog
        open={shareDialogOpen}
        onClose={() => setShareDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Share Interview</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Share this interview with candidates:
          </Typography>
          <TextField
            fullWidth
            value={`${window.location.origin}/interview/login?id=${interview.id}`}
            InputProps={{
              readOnly: true,
            }}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShareDialogOpen(false)}>
            Close
          </Button>
          <Button variant="contained">
            Copy Link
          </Button>
        </DialogActions>
      </Dialog>

      {/* Invite Dialog */}
      <Dialog
        open={inviteDialogOpen}
        onClose={() => setInviteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Send Invitation</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Send interview invitation to candidate:
          </Typography>
          <TextField
            fullWidth
            label="Candidate Email"
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            sx={{ mt: 2 }}
          />
          <Alert severity="info" sx={{ mt: 2 }}>
            An invitation email will be sent to the candidate with a link to access the interview.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInviteDialogOpen(false)}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleSendInvitation}
            disabled={!inviteEmail}
          >
            Send Invitation
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default InterviewDetail;
