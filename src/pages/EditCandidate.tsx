import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Grid,
  Avatar,
  IconButton,
  Divider,
  Alert,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Cancel,
  Delete,
  Add,
  Edit,
  Email,
  Phone,
  LinkedIn,
  Language,
  Upload,
  Person,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { ApplicationStatus } from '../types';

interface CandidateApplication {
  id: string;
  jobTitle: string;
  status: ApplicationStatus;
  interviewScore?: number;
  appliedAt: Date;
}

interface Candidate {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  resume?: string;
  linkedIn?: string;
  portfolio?: string;
  createdAt: Date;
  updatedAt: Date;
  applications: CandidateApplication[];
}

const EditCandidate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    linkedIn: '',
    portfolio: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Mock data - in real app, this would be fetched from API
  const mockCandidate: Candidate = {
    id: id || '1',
    email: 'nguyenvana@email.com',
    firstName: 'Nguyễn Văn',
    lastName: 'A',
    phone: '+84 123 456 789',
    linkedIn: 'https://linkedin.com/in/nguyenvana',
    portfolio: 'https://nguyenvana.dev',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
    applications: [
      {
        id: 'app1',
        jobTitle: 'Frontend Developer',
        status: ApplicationStatus.HIRED,
        interviewScore: 8.5,
        appliedAt: new Date('2024-01-10'),
      },
      {
        id: 'app2',
        jobTitle: 'React Developer',
        status: ApplicationStatus.INTERVIEWED,
        interviewScore: 7.2,
        appliedAt: new Date('2024-01-12'),
      },
    ],
  };

  useEffect(() => {
    // Simulate API call to fetch candidate data
    const fetchCandidate = async () => {
      setIsLoading(true);
      try {
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCandidate(mockCandidate);
        setFormData({
          firstName: mockCandidate.firstName,
          lastName: mockCandidate.lastName,
          email: mockCandidate.email,
          phone: mockCandidate.phone || '',
          linkedIn: mockCandidate.linkedIn || '',
          portfolio: mockCandidate.portfolio || '',
        });
      } catch (err) {
        setError('Failed to load candidate data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchCandidate();
  }, [id]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    setError('');
  };

  const handleSave = async () => {
    if (!candidate) return;

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      // Validate required fields
      if (!formData.firstName || !formData.lastName || !formData.email) {
        setError('Please fill in all required fields');
        return;
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setError('Please enter a valid email address');
        return;
      }

      // Mock API call to update candidate
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Update local state
      setCandidate(prev => prev ? {
        ...prev,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        linkedIn: formData.linkedIn,
        portfolio: formData.portfolio,
        updatedAt: new Date(),
      } : null);

      setSuccess('Candidate updated successfully!');
      
      // Redirect back to candidates list after 2 seconds
      setTimeout(() => {
        navigate('/candidates');
      }, 2000);

    } catch (err) {
      setError('Failed to update candidate. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!candidate) return;

    setIsLoading(true);
    setError('');

    try {
      // Mock API call to delete candidate
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Redirect back to candidates list
      navigate('/candidates');
    } catch (err) {
      setError('Failed to delete candidate. Please try again.');
    } finally {
      setIsLoading(false);
      setDeleteDialogOpen(false);
    }
  };

  const handleCancel = () => {
    navigate('/candidates');
  };

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case ApplicationStatus.HIRED:
        return 'success';
      case ApplicationStatus.INTERVIEWED:
        return 'info';
      case ApplicationStatus.APPLIED:
        return 'warning';
      case ApplicationStatus.REJECTED:
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: ApplicationStatus) => {
    switch (status) {
      case ApplicationStatus.APPLIED:
        return 'Applied';
      case ApplicationStatus.INTERVIEWED:
        return 'Interviewed';
      case ApplicationStatus.REJECTED:
        return 'Rejected';
      case ApplicationStatus.HIRED:
        return 'Hired';
      default:
        return 'Unknown';
    }
  };

  if (isLoading && !candidate) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography variant="h6">Loading candidate data...</Typography>
      </Box>
    );
  }

  if (!candidate) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography variant="h6">Candidate not found</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={handleCancel} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Box flex={1}>
          <Typography variant="h4" component="h1">
            Edit Candidate
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            Update candidate information and manage applications
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            startIcon={<Cancel />}
            onClick={handleCancel}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </Button>
        </Box>
      </Box>

      {/* Alerts */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3}>
        {/* Main Form */}
        <Box flex={2}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Personal Information
              </Typography>
              <Box display="flex" alignItems="center" gap={2} mb={3}>
                <Avatar sx={{ width: 64, height: 64 }}>
                  {formData.firstName[0]}{formData.lastName[0]}
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {formData.firstName} {formData.lastName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {formData.email}
                  </Typography>
                </Box>
              </Box>

              <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} gap={3}>
                <Box flex={1} minWidth={200}>
                  <TextField
                    fullWidth
                    label="First Name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </Box>
                <Box flex={1} minWidth={200}>
                  <TextField
                    fullWidth
                    label="Last Name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </Box>
                <Box width="100%">
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </Box>
                <Box flex={1} minWidth={200}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    disabled={isLoading}
                  />
                </Box>
                <Box flex={1} minWidth={200}>
                  <TextField
                    fullWidth
                    label="LinkedIn Profile"
                    value={formData.linkedIn}
                    onChange={(e) => handleInputChange('linkedIn', e.target.value)}
                    disabled={isLoading}
                    placeholder="https://linkedin.com/in/username"
                  />
                </Box>
                <Box width="100%">
                  <TextField
                    fullWidth
                    label="Portfolio Website"
                    value={formData.portfolio}
                    onChange={(e) => handleInputChange('portfolio', e.target.value)}
                    disabled={isLoading}
                    placeholder="https://yourportfolio.com"
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Resume Upload */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Resume
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <Button
                  variant="outlined"
                  startIcon={<Upload />}
                  disabled={isLoading}
                >
                  Upload Resume
                </Button>
                {candidate.resume && (
                  <Typography variant="body2" color="text.secondary">
                    Current: {candidate.resume}
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Sidebar */}
        <Box flex={1} minWidth={300}>
          {/* Applications */}
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">
                  Applications ({candidate.applications.length})
                </Typography>
                <Button
                  size="small"
                  startIcon={<Add />}
                  disabled={isLoading}
                >
                  Add Application
                </Button>
              </Box>
              <List dense>
                {candidate.applications.map((app) => (
                  <ListItem key={app.id}>
                    <ListItemText
                      primary={app.jobTitle}
                      secondary={
                        <Box>
                          <Chip
                            label={getStatusText(app.status)}
                            color={getStatusColor(app.status) as any}
                            size="small"
                            sx={{ mr: 1 }}
                          />
                          {app.interviewScore && (
                            <Typography variant="body2" component="span">
                              Score: {app.interviewScore}/10
                            </Typography>
                          )}
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <IconButton size="small" disabled={isLoading}>
                        <Edit />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Candidate Stats */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Statistics
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Total Applications:
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {candidate.applications.length}
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Hired Positions:
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {candidate.applications.filter(app => app.status === ApplicationStatus.HIRED).length}
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Average Score:
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {candidate.applications
                      .filter(app => app.interviewScore)
                      .reduce((acc, app) => acc + (app.interviewScore || 0), 0) / 
                      candidate.applications.filter(app => app.interviewScore).length || 0
                    }/10
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Member Since:
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {candidate.createdAt.toLocaleDateString()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card sx={{ mt: 2, border: '1px solid', borderColor: 'error.main' }}>
            <CardContent>
              <Typography variant="h6" color="error" gutterBottom>
                Danger Zone
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Once you delete a candidate, there is no going back. Please be certain.
              </Typography>
              <Button
                variant="outlined"
                color="error"
                startIcon={<Delete />}
                onClick={() => setDeleteDialogOpen(true)}
                disabled={isLoading}
                sx={{ mt: 1 }}
              >
                Delete Candidate
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Delete Candidate</DialogTitle>
        <DialogContent>
          <Typography variant="body1" gutterBottom>
            Are you sure you want to delete this candidate? This action cannot be undone.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This will permanently remove all data associated with {candidate.firstName} {candidate.lastName}.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            color="error"
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EditCandidate;
