import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  LinearProgress,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
} from '@mui/material';
import {
  VideoCall,
  People,
  Assessment,
  TrendingUp,
  Add,
  PlayArrow,
  MoreVert,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { InterviewStatus, InterviewMode } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock data - in real app, this would come from API
  const stats = {
    totalInterviews: 24,
    completedInterviews: 18,
    pendingInterviews: 6,
    totalCandidates: 156,
    averageScore: 7.8,
  };

  const recentInterviews = [
    {
      id: '1',
      candidateName: 'Nguyễn Văn A',
      position: 'Frontend Developer',
      status: InterviewStatus.COMPLETED,
      score: 8.5,
      completedAt: '2024-01-15T10:30:00Z',
    },
    {
      id: '2',
      candidateName: 'Trần Thị B',
      position: 'Backend Developer',
      status: InterviewStatus.IN_PROGRESS,
      score: null,
      completedAt: null,
    },
    {
      id: '3',
      candidateName: 'Lê Văn C',
      position: 'Full-stack Developer',
      status: InterviewStatus.PENDING,
      score: null,
      completedAt: null,
    },
  ];

  const upcomingInterviews = [
    {
      id: '4',
      candidateName: 'Phạm Thị D',
      position: 'UI/UX Designer',
      scheduledAt: '2024-01-16T14:00:00Z',
    },
    {
      id: '5',
      candidateName: 'Hoàng Văn E',
      position: 'DevOps Engineer',
      scheduledAt: '2024-01-17T09:30:00Z',
    },
  ];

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

  const getStatusText = (status: InterviewStatus) => {
    switch (status) {
      case InterviewStatus.COMPLETED:
        return 'Completed';
      case InterviewStatus.IN_PROGRESS:
        return 'In Progress';
      case InterviewStatus.PENDING:
        return 'Pending';
      default:
        return 'Unknown';
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Dashboard
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/interviews/create')}
        >
          Create Interview
        </Button>
      </Box>

      {/* Stats Cards */}
      <Box display="flex" flexWrap="wrap" gap={3} mb={4}>
        <Box   >
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Total Interviews
                  </Typography>
                  <Typography variant="h4">{stats.totalInterviews}</Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <VideoCall />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box   >
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Completed
                  </Typography>
                  <Typography variant="h4">{stats.completedInterviews}</Typography>
                  <LinearProgress
                    variant="determinate"
                    value={(stats.completedInterviews / stats.totalInterviews) * 100}
                    sx={{ mt: 1 }}
                  />
                </Box>
                <Avatar sx={{ bgcolor: 'success.main' }}>
                  <Assessment />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box   >
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Total Candidates
                  </Typography>
                  <Typography variant="h4">{stats.totalCandidates}</Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'info.main' }}>
                  <People />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box   >
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Average Score
                  </Typography>
                  <Typography variant="h4">{stats.averageScore}/10</Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'warning.main' }}>
                  <TrendingUp />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Box display="flex" flexWrap="wrap" gap={3}>
        {/* Recent Interviews */}
        <Box  >
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Recent Interviews</Typography>
                <Button
                  size="small"
                  onClick={() => navigate('/interviews')}
                >
                  View All
                </Button>
              </Box>
              <List>
                {recentInterviews.map((interview, index) => (
                  <ListItem key={interview.id} divider={index < recentInterviews.length - 1}>
                    <ListItemAvatar>
                      <Avatar>
                        {interview.candidateName.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={interview.candidateName}
                      secondary={interview.position}
                    />
                    <Box display="flex" alignItems="center" gap={1}>
                      <Chip
                        label={getStatusText(interview.status)}
                        color={getStatusColor(interview.status) as any}
                        size="small"
                      />
                      {interview.score && (
                        <Typography variant="body2" color="textSecondary">
                          {interview.score}/10
                        </Typography>
                      )}
                      <IconButton size="small">
                        <MoreVert />
                      </IconButton>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>

        {/* Upcoming Interviews */}
        <Box  >
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>
                Upcoming Interviews
              </Typography>
              <List>
                {upcomingInterviews.map((interview, index) => (
                  <ListItem key={interview.id} divider={index < upcomingInterviews.length - 1}>
                    <ListItemAvatar>
                      <Avatar>
                        {interview.candidateName.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={interview.candidateName}
                      secondary={interview.position}
                    />
                    <ListItemSecondaryAction>
                      <IconButton size="small">
                        <PlayArrow />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
