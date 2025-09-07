import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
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
  FormControlLabel,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Add,
  MoreVert,
  Edit,
  Delete,
  PlayArrow,
  Visibility,
  Share,
  FilterList,
  Search,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { InterviewTemplate, InterviewStatus, QuestionType } from '../types';

const Interviews: React.FC = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedInterview, setSelectedInterview] = useState<InterviewTemplate | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock data
  const interviews: InterviewTemplate[] = [
    {
      id: '1',
      name: 'Frontend Developer Interview',
      description: 'Technical interview for frontend developer position',
      duration: 30,
      language: 'Vietnamese',
      questions: [
        {
          id: 'q1',
          text: 'Tell me about yourself',
          type: QuestionType.VIDEO,
          order: 1,
          timeLimit: 120,
          required: true,
        },
        {
          id: 'q2',
          text: 'What is your experience with React?',
          type: QuestionType.VIDEO,
          order: 2,
          timeLimit: 180,
          required: true,
        },
      ],
      evaluationCriteria: [],
      organizationId: 'org1',
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      name: 'Backend Developer Interview',
      description: 'Technical interview for backend developer position',
      duration: 45,
      language: 'English',
      questions: [
        {
          id: 'q3',
          text: 'Explain microservices architecture',
          type: QuestionType.VIDEO,
          order: 1,
          timeLimit: 300,
          required: true,
        },
      ],
      evaluationCriteria: [],
      organizationId: 'org1',
      createdAt: new Date('2024-01-12'),
      updatedAt: new Date('2024-01-14'),
    },
  ];

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, interview: InterviewTemplate) => {
    setAnchorEl(event.currentTarget);
    setSelectedInterview(interview);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedInterview(null);
  };

  const handleEdit = () => {
    if (selectedInterview) {
      navigate(`/interviews/${selectedInterview.id}/edit`);
    }
    handleMenuClose();
  };

  const handleDelete = () => {
    // Handle delete logic
    handleMenuClose();
  };

  const handleShare = () => {
    if (selectedInterview) {
      navigate(`/interviews/${selectedInterview.id}/share`);
    }
    handleMenuClose();
  };

  const handleView = () => {
    if (selectedInterview) {
      navigate(`/interviews/${selectedInterview.id}`);
    }
    handleMenuClose();
  };

  const handleStartInterview = () => {
    if (selectedInterview) {
      navigate(`/interviews/${selectedInterview.id}/start`);
    }
    handleMenuClose();
  };

  const filteredInterviews = interviews.filter(interview => {
    const matchesSearch = interview.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         interview.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Interviews
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setCreateDialogOpen(true)}
        >
          Create Interview
        </Button>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" flexWrap="wrap" gap={2} alignItems="center">
            <Box  >
              <TextField
                fullWidth
                placeholder="Search interviews..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Box>
            <Box  >
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  label="Status"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="draft">Draft</MenuItem>
                  <MenuItem value="archived">Archived</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box  >
              <Button
                variant="outlined"
                startIcon={<FilterList />}
                fullWidth
              >
                More Filters
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Interviews List */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Interview</TableCell>
              <TableCell>Duration</TableCell>
              <TableCell>Language</TableCell>
              <TableCell>Questions</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredInterviews.map((interview) => (
              <TableRow key={interview.id} hover>
                <TableCell>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="medium">
                      {interview.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {interview.description}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {interview.duration} minutes
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={interview.language}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {interview.questions.length} questions
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {interview.createdAt.toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Start Interview">
                    <IconButton
                      size="small"
                      onClick={() => handleStartInterview()}
                    >
                      <PlayArrow />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => handleView()}
                    >
                      <Visibility />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Share">
                    <IconButton
                      size="small"
                      onClick={() => handleShare()}
                    >
                      <Share />
                    </IconButton>
                  </Tooltip>
                  <IconButton
                    size="small"
                    onClick={(e) => handleMenuOpen(e, interview)}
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
        <MenuItem onClick={handleEdit}>
          <Edit sx={{ mr: 1 }} />
          Edit
        </MenuItem>
        <MenuItem onClick={handleShare}>
          <Share sx={{ mr: 1 }} />
          Share
        </MenuItem>
        <MenuItem onClick={handleStartInterview}>
          <PlayArrow sx={{ mr: 1 }} />
          Start Interview
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>

      {/* Create Interview Dialog */}
      <Dialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Create New Interview</DialogTitle>
        <DialogContent>
          <Box display="flex" flexWrap="wrap" gap={2} sx={{ mt: 1 }}>
            <Box >
              <TextField
                fullWidth
                label="Interview Name"
                placeholder="e.g., Frontend Developer Interview"
              />
            </Box>
            <Box >
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                placeholder="Describe the interview purpose and requirements"
              />
            </Box>
            <Box  >
              <TextField
                fullWidth
                label="Duration (minutes)"
                type="number"
                defaultValue={30}
              />
            </Box>
            <Box  >
              <FormControl fullWidth>
                <InputLabel>Language</InputLabel>
                <Select label="Language" defaultValue="Vietnamese">
                  <MenuItem value="Vietnamese">Vietnamese</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Japanese">Japanese</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box >
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Ask questions about candidate's CV"
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              setCreateDialogOpen(false);
              navigate('/interviews/create');
            }}
          >
            Create Interview
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Interviews;
