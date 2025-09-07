import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  IconButton,
  Menu,
  MenuItem,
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
  Rating,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Alert,
  Tabs,
  Tab,
} from '@mui/material';
import {
  MoreVert,
  Visibility,
  Download,
  Share,
  FilterList,
  Search,
  VideoCall,
  Assessment,
  Person,
  Schedule,
  PlayArrow,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { InterviewStatus, InterviewMode, Verdict } from '../types';

interface Submission {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  interviewId: string;
  interviewTitle: string;
  status: InterviewStatus;
  mode: InterviewMode;
  score?: number;
  verdict?: Verdict;
  duration: number;
  completedAt?: Date;
  createdAt: Date;
  attempts: number;
  language: string;
  overallScore?: number;
  dimensionScores: {
    criteria: string;
    score: number;
    maxScore: number;
  }[];
  evidence: {
    type: string;
    description: string;
    timestamp: number;
  }[];
}

const Submissions: React.FC = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [verdictFilter, setVerdictFilter] = useState('all');
  const [tabValue, setTabValue] = useState(0);
  const [playingItem, setPlayingItem] = useState<any>(null);
  const [playDialogOpen, setPlayDialogOpen] = useState(false);

  const submissions: Submission[] = [
    {
      id: '1',
      candidateId: 'c1',
      candidateName: 'Nguyễn Văn A',
      candidateEmail: 'nguyenvana@email.com',
      interviewId: 'i1',
      interviewTitle: 'Frontend Developer Interview',
      status: InterviewStatus.COMPLETED,
      mode: InterviewMode.REAL,
      score: 8.5,
      verdict: Verdict.HIRE,
      duration: 25,
      completedAt: new Date('2024-01-15'),
      createdAt: new Date('2024-01-10'),
      attempts: 1,
      language: 'Vietnamese',
      overallScore: 8.5,
      dimensionScores: [
        { criteria: 'Technical Skills', score: 8, maxScore: 10 },
        { criteria: 'Problem Solving', score: 9, maxScore: 10 },
        { criteria: 'Communication', score: 8, maxScore: 10 },
      ],
      evidence: [
        { type: 'Video', description: 'Technical discussion', timestamp: 300 },
        { type: 'Audio', description: 'Code review session', timestamp: 180 },
      ],
    },
    {
      id: '2',
      candidateId: 'c2',
      candidateName: 'Trần Thị B',
      candidateEmail: 'tranthib@email.com',
      interviewId: 'i2',
      interviewTitle: 'Backend Developer Interview',
      status: InterviewStatus.COMPLETED,
      mode: InterviewMode.REAL,
      score: 7.2,
      verdict: Verdict.NO_HIRE,
      duration: 30,
      completedAt: new Date('2024-01-12'),
      createdAt: new Date('2024-01-08'),
      attempts: 2,
      language: 'English',
      overallScore: 7.2,
      dimensionScores: [
        { criteria: 'Technical Skills', score: 7, maxScore: 10 },
        { criteria: 'Problem Solving', score: 8, maxScore: 10 },
        { criteria: 'Communication', score: 6, maxScore: 10 },
      ],
      evidence: [
        { type: 'Video', description: 'System design discussion', timestamp: 450 },
        { type: 'Audio', description: 'Database optimization', timestamp: 200 },
      ],
    },
  ];

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, submission: Submission) => {
    setAnchorEl(event.currentTarget);
    setSelectedSubmission(submission);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleView = () => {
    if (selectedSubmission) {
      setViewDialogOpen(true);
    }
    handleMenuClose();
  };

  const handlePlay = (item: any) => {
    setPlayingItem(item);
    setPlayDialogOpen(true);
  };

  const handlePlayDialogClose = () => {
    setPlayDialogOpen(false);
    setPlayingItem(null);
  };

  const handleViewDialogClose = () => {
    setViewDialogOpen(false);
    setSelectedSubmission(null);
  };

  const getStatusColor = (status: InterviewStatus) => {
    switch (status) {
      case InterviewStatus.COMPLETED:
        return 'success';
      case InterviewStatus.IN_PROGRESS:
        return 'warning';
      case InterviewStatus.PENDING:
        return 'info';
      default:
        return 'default';
    }
  };

  const getVerdictColor = (verdict?: Verdict) => {
    switch (verdict) {
      case Verdict.HIRE:
        return 'success';
      case Verdict.NO_HIRE:
        return 'error';
      case Verdict.NO_HIRE:
        return 'warning';
      default:
        return 'default';
    }
  };

  const filteredSubmissions = submissions.filter((submission) => {
    const matchesSearch = submission.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.candidateEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.interviewTitle.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || submission.status === statusFilter;
    const matchesVerdict = verdictFilter === 'all' || submission.verdict === verdictFilter;
    
    return matchesSearch && matchesStatus && matchesVerdict;
  });

  const renderEvidence = (evidence: any[]) => {
    return evidence.map((item, index) => (
      <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Chip
          icon={item.type === 'Video' ? <VideoCall /> : <Assessment />}
          label={item.type}
          size="small"
          color={item.type === 'Video' ? 'primary' : 'secondary'}
        />
        <Typography variant="body2" sx={{ flex: 1 }}>
          {item.description}
        </Typography>
        <Button
          size="small"
          startIcon={<PlayArrow />}
          onClick={() => handlePlay(item)}
        >
          Play
        </Button>
      </Box>
    ));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Submissions
      </Typography>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <TextField
              placeholder="Search submissions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="small"
              sx={{ minWidth: 200 }}
            />
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                label="Status"
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value={InterviewStatus.COMPLETED}>Completed</MenuItem>
                <MenuItem value={InterviewStatus.IN_PROGRESS}>In Progress</MenuItem>
                <MenuItem value={InterviewStatus.PENDING}>Pending</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Verdict</InputLabel>
              <Select
                value={verdictFilter}
                onChange={(e) => setVerdictFilter(e.target.value)}
                label="Verdict"
              >
                <MenuItem value="all">All Verdicts</MenuItem>
                <MenuItem value={Verdict.HIRE}>Hire</MenuItem>
                <MenuItem value={Verdict.NO_HIRE}>No Hire</MenuItem>
                <MenuItem value={Verdict.NO_HIRE}>No Hire</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </CardContent>
      </Card>

      {/* Submissions Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Candidate</TableCell>
              <TableCell>Interview</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Score</TableCell>
              <TableCell>Verdict</TableCell>
              <TableCell>Duration</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredSubmissions.map((submission) => (
              <TableRow key={submission.id}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar sx={{ width: 32, height: 32 }}>
                      {submission.candidateName.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight="medium">
                        {submission.candidateName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {submission.candidateEmail}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {submission.interviewTitle}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {submission.language}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={submission.status}
                    color={getStatusColor(submission.status) as any}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Rating
                      value={submission.score ? submission.score / 2 : 0}
                      precision={0.1}
                      readOnly
                      size="small"
                    />
                    <Typography variant="body2">
                      {submission.score?.toFixed(1) || 'N/A'}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  {submission.verdict && (
                    <Chip
                      label={submission.verdict}
                      color={getVerdictColor(submission.verdict) as any}
                      size="small"
                    />
                  )}
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {submission.duration} min
                  </Typography>
                </TableCell>
                <TableCell>
                  <IconButton
                    onClick={(e) => handleMenuClick(e, submission)}
                    size="small"
                  >
                    <MoreVert />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleView}>
          <Visibility sx={{ mr: 1 }} />
          View Details
        </MenuItem>
        <MenuItem>
          <Download sx={{ mr: 1 }} />
          Download
        </MenuItem>
        <MenuItem>
          <Share sx={{ mr: 1 }} />
          Share
        </MenuItem>
      </Menu>

      {/* View Dialog */}
      <Dialog
        open={viewDialogOpen}
        onClose={handleViewDialogClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          Submission Details
        </DialogTitle>
        <DialogContent>
          {selectedSubmission && (
            <Box>
              <Tabs
                value={tabValue}
                onChange={(e, newValue) => setTabValue(newValue)}
                sx={{ mb: 2 }}
              >
                <Tab label="Overview" />
                <Tab label="Evidence" />
                <Tab label="Scores" />
              </Tabs>

              {tabValue === 0 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Candidate Information
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                    <Avatar sx={{ width: 64, height: 64 }}>
                      {selectedSubmission.candidateName.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="h6">
                        {selectedSubmission.candidateName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {selectedSubmission.candidateEmail}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                        <Chip
                          label={selectedSubmission.status}
                          color={getStatusColor(selectedSubmission.status) as any}
                          size="small"
                        />
                        {selectedSubmission.verdict && (
                          <Chip
                            label={selectedSubmission.verdict}
                            color={getVerdictColor(selectedSubmission.verdict) as any}
                            size="small"
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>

                  <Typography variant="h6" gutterBottom>
                    Interview Details
                  </Typography>
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Interview Title
                      </Typography>
                      <Typography variant="body1">
                        {selectedSubmission.interviewTitle}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Language
                      </Typography>
                      <Typography variant="body1">
                        {selectedSubmission.language}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Duration
                      </Typography>
                      <Typography variant="body1">
                        {selectedSubmission.duration} minutes
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Attempts
                      </Typography>
                      <Typography variant="body1">
                        {selectedSubmission.attempts}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Overall Score
                      </Typography>
                      <Typography variant="body1">
                        {selectedSubmission.overallScore?.toFixed(1) || 'N/A'}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Completed At
                      </Typography>
                      <Typography variant="body1">
                        {selectedSubmission.completedAt?.toLocaleDateString() || 'N/A'}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              )}

              {tabValue === 1 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Evidence
                  </Typography>
                  {selectedSubmission.evidence.length > 0 ? (
                    renderEvidence(selectedSubmission.evidence)
                  ) : (
                    <Alert severity="info">
                      No evidence available for this submission.
                    </Alert>
                  )}
                </Box>
              )}

              {tabValue === 2 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Dimension Scores
                  </Typography>
                  {selectedSubmission.dimensionScores.map((dimension, index) => (
                    <Box key={index} sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">
                          {dimension.criteria}
                        </Typography>
                        <Typography variant="body2">
                          {dimension.score}/{dimension.maxScore}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(dimension.score / dimension.maxScore) * 100}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleViewDialogClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Play Dialog */}
      <Dialog
        open={playDialogOpen}
        onClose={handlePlayDialogClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {playingItem?.type === 'Video' ? 'Video Player' : 'Audio Player'}
        </DialogTitle>
        <DialogContent>
          {playingItem && (
            <Box>
              <Typography variant="h6" gutterBottom>
                {playingItem.description}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Duration: {Math.floor(playingItem.timestamp / 60)}:{(playingItem.timestamp % 60).toString().padStart(2, '0')}
              </Typography>
              <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1, textAlign: 'center' }}>
                {playingItem.type === 'Video' ? (
                  <Box>
                    <VideoCall sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
                    <Typography variant="body1" color="text.secondary">
                      Video player will be integrated here
                    </Typography>
                  </Box>
                ) : (
                  <Box>
                    <Assessment sx={{ fontSize: 64, color: 'secondary.main', mb: 2 }} />
                    <Typography variant="body1" color="text.secondary">
                      Audio player will be integrated here
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handlePlayDialogClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Submissions;
