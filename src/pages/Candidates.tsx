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
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Alert,
} from '@mui/material';
import {
  MoreVert,
  Visibility,
  Edit,
  Delete,
  PersonAdd,
  Search,
  FilterList,
  Email,
  Phone,
  LinkedIn,
  Language,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Candidate, ApplicationStatus, InterviewStatus, Application } from '../types';

interface CandidateApplication {
  id: string;
  jobTitle: string;
  status: ApplicationStatus;
  interviewScore?: number;
  appliedAt: Date;
}

interface CandidateWithApplications {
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

const Candidates: React.FC = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateWithApplications | null>(null);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock data
  const candidates: CandidateWithApplications[] = [
    {
      id: '1',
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
    },
    {
      id: '2',
      email: 'tranthib@email.com',
      firstName: 'Trần Thị',
      lastName: 'B',
      phone: '+84 987 654 321',
      linkedIn: 'https://linkedin.com/in/tranthib',
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-14'),
      applications: [
        {
          id: 'app3',
          jobTitle: 'Backend Developer',
          status: ApplicationStatus.REJECTED,
          appliedAt: new Date('2024-01-08'),
        },
      ],
    },
    {
      id: '3',
      email: 'levanc@email.com',
      firstName: 'Lê Văn',
      lastName: 'C',
      phone: '+84 555 123 456',
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-13'),
      applications: [
        {
          id: 'app4',
          jobTitle: 'Full-stack Developer',
          status: ApplicationStatus.APPLIED,
          appliedAt: new Date('2024-01-15'),
        },
      ],
    },
  ];

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, candidate: CandidateWithApplications) => {
    setAnchorEl(event.currentTarget);
    setSelectedCandidate(candidate);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMenuCloseWithReset = () => {
    setAnchorEl(null);
    setSelectedCandidate(null);
  };

  const handleView = () => {
    if (selectedCandidate) {
      setViewDialogOpen(true);
    }
    handleMenuClose();
  };

  const handleViewDirect = (candidate: CandidateWithApplications) => {
    setSelectedCandidate(candidate);
    setViewDialogOpen(true);
  };

  const handleEdit = () => {
    if (selectedCandidate) {
      navigate(`/candidates/${selectedCandidate.id}/edit`);
    }
    handleMenuCloseWithReset();
  };

  const handleDelete = () => {
    // Handle delete logic
    handleMenuCloseWithReset();
  };

  const handleInviteToInterview = () => {
    setInviteDialogOpen(true);
    handleMenuCloseWithReset();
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

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = 
      candidate.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Candidates
        </Typography>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            startIcon={<FilterList />}
          >
            More Filters
          </Button>
          <Button
            variant="contained"
            startIcon={<PersonAdd />}
            onClick={() => setInviteDialogOpen(true)}
          >
            Invite Candidate
          </Button>
        </Box>
      </Box>

      {/* Search and Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={2} alignItems="center">
            <Box flex={1} width="100%">
              <TextField
                fullWidth
                placeholder="Search candidates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Box>
            <Box minWidth={150}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  label="Status"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value={ApplicationStatus.APPLIED}>Applied</MenuItem>
                  <MenuItem value={ApplicationStatus.INTERVIEWED}>Interviewed</MenuItem>
                  <MenuItem value={ApplicationStatus.HIRED}>Hired</MenuItem>
                  <MenuItem value={ApplicationStatus.REJECTED}>Rejected</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Candidates List */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Candidate</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Applications</TableCell>
              <TableCell>Last Activity</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCandidates.map((candidate) => (
              <TableRow key={candidate.id} hover>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar>
                      {candidate.firstName[0]}{candidate.lastName[0]}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="medium">
                        {candidate.firstName} {candidate.lastName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {candidate.email}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="flex" flexDirection="column" gap={0.5}>
                    {candidate.phone && (
                      <Box display="flex" alignItems="center" gap={1}>
                        <Phone fontSize="small" color="action" />
                        <Typography variant="body2">
                          {candidate.phone}
                        </Typography>
                      </Box>
                    )}
                    {candidate.linkedIn && (
                      <Box display="flex" alignItems="center" gap={1}>
                        <LinkedIn fontSize="small" color="action" />
                        <Typography variant="body2" color="primary">
                          LinkedIn
                        </Typography>
                      </Box>
                    )}
                    {candidate.portfolio && (
                      <Box display="flex" alignItems="center" gap={1}>
                        <Language fontSize="small" color="action" />
                        <Typography variant="body2" color="primary">
                          Portfolio
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="flex" flexDirection="column" gap={1}>
                    {candidate.applications.map((app) => (
                      <Box key={app.id} display="flex" alignItems="center" gap={1}>
                        <Chip
                          label={getStatusText(app.status)}
                          color={getStatusColor(app.status) as any}
                          size="small"
                        />
                        <Typography variant="body2" color="text.secondary">
                          {app.jobTitle}
                        </Typography>
                        {app.interviewScore && (
                          <Rating
                            value={app.interviewScore / 2}
                            precision={0.1}
                            size="small"
                            readOnly
                          />
                        )}
                      </Box>
                    ))}
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {candidate.updatedAt.toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => handleViewDirect(candidate)}
                    >
                      <Visibility />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      onClick={() => navigate(`/candidates/${candidate.id}/edit`)}
                    >
                      <Edit />
                    </IconButton>
                  </Tooltip>
                  <IconButton
                    size="small"
                    onClick={(e) => handleMenuOpen(e, candidate)}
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
        <MenuItem onClick={handleInviteToInterview}>
          <PersonAdd sx={{ mr: 1 }} />
          Invite to Interview
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>

      {/* Invite Candidate Dialog */}
      <Dialog
        open={inviteDialogOpen}
        onClose={() => setInviteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Invite Candidate</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Candidate Email"
            type="email"
            sx={{ mt: 2 }}
          />
          <TextField
            fullWidth
            label="Interview Position"
            sx={{ mt: 2 }}
          />
          <TextField
            fullWidth
            label="Message (Optional)"
            multiline
            rows={3}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInviteDialogOpen(false)}>
            Cancel
          </Button>
          <Button variant="contained">
            Send Invitation
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Candidate Dialog */}
      <Dialog
        open={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Candidate Details</DialogTitle>
        <DialogContent>
          {selectedCandidate && (
            <Box>
              <Box display="flex" alignItems="center" gap={2} mb={3}>
                <Avatar sx={{ width: 64, height: 64 }}>
                  {selectedCandidate.firstName[0]}{selectedCandidate.lastName[0]}
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {selectedCandidate.firstName} {selectedCandidate.lastName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedCandidate.email}
                  </Typography>
                </Box>
              </Box>

              <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3}>
                <Box flex={1}>
                  <Typography variant="subtitle2" gutterBottom>
                    Contact Information
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemText
                        primary="Email"
                        secondary={selectedCandidate.email}
                      />
                    </ListItem>
                    {selectedCandidate.phone && (
                      <ListItem>
                        <ListItemText
                          primary="Phone"
                          secondary={selectedCandidate.phone}
                        />
                      </ListItem>
                    )}
                    {selectedCandidate.linkedIn && (
                      <ListItem>
                        <ListItemText
                          primary="LinkedIn"
                          secondary={selectedCandidate.linkedIn}
                        />
                      </ListItem>
                    )}
                    {selectedCandidate.portfolio && (
                      <ListItem>
                        <ListItemText
                          primary="Portfolio"
                          secondary={selectedCandidate.portfolio}
                        />
                      </ListItem>
                    )}
                  </List>
                </Box>

                <Box flex={1}>
                  <Typography variant="subtitle2" gutterBottom>
                    Applications
                  </Typography>
                  <List dense>
                    {selectedCandidate.applications.map((app) => (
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
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>
            Close
          </Button>
          <Button variant="contained">
            Invite to Interview
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Candidates;
