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
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
  Tabs,
  Tab,
} from '@mui/material';
import {
  MoreVert,
  Download,
  Share,
  FilterList,
  Assessment,
  TrendingUp,
  TrendingDown,
  Star,
  StarBorder,
  Visibility,
  VideoCall,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Scorecard, Verdict, EvidenceType } from '../types';

const Reports: React.FC = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedReport, setSelectedReport] = useState<Scorecard | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [verdictFilter, setVerdictFilter] = useState('all');

  // Mock data
  const reports: (Scorecard & {
    candidateName: string;
    position: string;
    interviewDate: Date;
    duration: number;
  })[] = [
    {
      id: '1',
      sessionId: 'session1',
      overallScore: 8.5,
      dimensionScores: [
        {
          criteriaId: 'tech',
          score: 8.5,
          maxScore: 10,
          evidence: [],
          confidence: 0.85,
        },
        {
          criteriaId: 'communication',
          score: 8.0,
          maxScore: 10,
          evidence: [],
          confidence: 0.80,
        },
        {
          criteriaId: 'problem_solving',
          score: 9.0,
          maxScore: 10,
          evidence: [],
          confidence: 0.90,
        },
      ],
      evidence: [
        {
          id: 'e1',
          type: EvidenceType.VIDEO_SEGMENT,
          content: 'Strong technical explanation of React hooks',
          timestamp: 120,
          confidence: 0.85,
          description: 'Candidate demonstrated deep understanding of React hooks',
        },
        {
          id: 'e2',
          type: EvidenceType.TRANSCRIPT,
          content: 'Clear communication of complex concepts',
          timestamp: 180,
          confidence: 0.80,
          description: 'Explained technical concepts in accessible language',
        },
      ],
      confidence: 0.85,
      verdict: Verdict.HIRE,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
      candidateName: 'Nguyễn Văn A',
      position: 'Frontend Developer',
      interviewDate: new Date('2024-01-15'),
      duration: 30,
    },
    {
      id: '2',
      sessionId: 'session2',
      overallScore: 6.2,
      dimensionScores: [
        {
          criteriaId: 'tech',
          score: 5.5,
          maxScore: 10,
          evidence: [],
          confidence: 0.70,
        },
        {
          criteriaId: 'communication',
          score: 7.0,
          maxScore: 10,
          evidence: [],
          confidence: 0.75,
        },
        {
          criteriaId: 'problem_solving',
          score: 6.0,
          maxScore: 10,
          evidence: [],
          confidence: 0.65,
        },
      ],
      evidence: [
        {
          id: 'e3',
          type: EvidenceType.VIDEO_SEGMENT,
          content: 'Struggled with advanced JavaScript concepts',
          timestamp: 90,
          confidence: 0.70,
          description: 'Had difficulty explaining closures and prototypes',
        },
      ],
      confidence: 0.70,
      verdict: Verdict.NO_HIRE,
      createdAt: new Date('2024-01-14'),
      updatedAt: new Date('2024-01-14'),
      candidateName: 'Trần Thị B',
      position: 'Backend Developer',
      interviewDate: new Date('2024-01-14'),
      duration: 45,
    },
    {
      id: '3',
      sessionId: 'session3',
      overallScore: 9.2,
      dimensionScores: [
        {
          criteriaId: 'tech',
          score: 9.5,
          maxScore: 10,
          evidence: [],
          confidence: 0.95,
        },
        {
          criteriaId: 'communication',
          score: 9.0,
          maxScore: 10,
          evidence: [],
          confidence: 0.90,
        },
        {
          criteriaId: 'problem_solving',
          score: 9.0,
          maxScore: 10,
          evidence: [],
          confidence: 0.90,
        },
      ],
      evidence: [
        {
          id: 'e4',
          type: EvidenceType.VIDEO_SEGMENT,
          content: 'Excellent problem-solving approach',
          timestamp: 200,
          confidence: 0.95,
          description: 'Demonstrated systematic approach to complex problems',
        },
      ],
      confidence: 0.92,
      verdict: Verdict.STRONG_HIRE,
      createdAt: new Date('2024-01-13'),
      updatedAt: new Date('2024-01-13'),
      candidateName: 'Lê Văn C',
      position: 'Full-stack Developer',
      interviewDate: new Date('2024-01-13'),
      duration: 30,
    },
  ];

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, report: Scorecard) => {
    setAnchorEl(event.currentTarget);
    setSelectedReport(report);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedReport(null);
  };

  const handleView = () => {
    setViewDialogOpen(true);
    handleMenuClose();
  };

  const handleDownload = () => {
    // Handle download logic
    handleMenuClose();
  };

  const handleShare = () => {
    // Handle share logic
    handleMenuClose();
  };

  const getVerdictColor = (verdict: Verdict) => {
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

  const getVerdictText = (verdict: Verdict) => {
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
        return 'Unknown';
    }
  };

  const getVerdictIcon = (verdict: Verdict) => {
    switch (verdict) {
      case Verdict.STRONG_HIRE:
        return <TrendingUp color="success" />;
      case Verdict.HIRE:
        return <Star color="success" />;
      case Verdict.NO_HIRE:
        return <StarBorder color="error" />;
      case Verdict.STRONG_NO_HIRE:
        return <TrendingDown color="error" />;
      default:
        return null;
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = 
      report.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.position.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesVerdict = verdictFilter === 'all' || report.verdict === verdictFilter;
    
    return matchesSearch && matchesVerdict;
  });

  const renderOverview = () => (
    <Box display="flex" flexWrap="wrap" gap={3} sx={{ mb: 3 }}>
      <Box flex={1} minWidth={200} maxWidth={300}>
        <Card>
          <CardContent>
            <Typography color="textSecondary" gutterBottom>
              Total Interviews
            </Typography>
            <Typography variant="h4">{reports.length}</Typography>
          </CardContent>
        </Card>
      </Box>
      <Box flex={1} minWidth={200} maxWidth={300}>
        <Card>
          <CardContent>
            <Typography color="textSecondary" gutterBottom>
              Average Score
            </Typography>
            <Typography variant="h4">
              {(reports.reduce((sum, r) => sum + r.overallScore, 0) / reports.length).toFixed(1)}
            </Typography>
          </CardContent>
        </Card>
      </Box>
      <Box flex={1} minWidth={200} maxWidth={300}>
        <Card>
          <CardContent>
            <Typography color="textSecondary" gutterBottom>
              Hire Rate
            </Typography>
            <Typography variant="h4">
              {Math.round((reports.filter(r => r.verdict === Verdict.HIRE || r.verdict === Verdict.STRONG_HIRE).length / reports.length) * 100)}%
            </Typography>
          </CardContent>
        </Card>
      </Box>
      <Box flex={1} minWidth={200} maxWidth={300}>
        <Card>
          <CardContent>
            <Typography color="textSecondary" gutterBottom>
              High Confidence
            </Typography>
            <Typography variant="h4">
              {reports.filter(r => r.confidence > 0.8).length}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );

  const renderReportsList = () => (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Candidate</TableCell>
            <TableCell>Position</TableCell>
            <TableCell>Overall Score</TableCell>
            <TableCell>Confidence</TableCell>
            <TableCell>Verdict</TableCell>
            <TableCell>Interview Date</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredReports.map((report) => (
            <TableRow key={report.id} hover>
              <TableCell>
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar>
                    {report.candidateName.split(' ').map(n => n[0]).join('')}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="medium">
                      {report.candidateName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Session: {report.sessionId}
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="body2">
                  {report.position}
                </Typography>
              </TableCell>
              <TableCell>
                <Box display="flex" alignItems="center" gap={1}>
                  <Rating
                    value={report.overallScore / 2}
                    precision={0.1}
                    size="small"
                    readOnly
                  />
                  <Typography variant="body2">
                    {report.overallScore}/10
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box display="flex" alignItems="center" gap={1}>
                  <LinearProgress
                    variant="determinate"
                    value={report.confidence * 100}
                    sx={{ width: 60, height: 6, borderRadius: 3 }}
                  />
                  <Typography variant="body2">
                    {Math.round(report.confidence * 100)}%
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Chip
                  icon={getVerdictIcon(report.verdict) || undefined}
                  label={getVerdictText(report.verdict)}
                  color={getVerdictColor(report.verdict) as any}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2">
                  {report.interviewDate.toLocaleDateString()}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Tooltip title="View Details">
                  <IconButton
                    size="small"
                    onClick={() => handleView()}
                  >
                    <Visibility />
                  </IconButton>
                </Tooltip>
                <IconButton
                  size="small"
                  onClick={(e) => handleMenuOpen(e, report)}
                >
                  <MoreVert />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Reports & Analytics
        </Typography>
        <Box>
          <Button
            variant="outlined"
            startIcon={<Download />}
            sx={{ mr: 1 }}
          >
            Export
          </Button>
          <Button
            variant="contained"
            startIcon={<Assessment />}
          >
            Generate Report
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="Overview" />
            <Tab label="Detailed Reports" />
            <Tab label="Analytics" />
          </Tabs>
        </Box>
      </Card>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" flexWrap="wrap" gap={2} alignItems="center">
            <Box flex={1} minWidth={200} maxWidth={300}>
              <TextField
                fullWidth
                placeholder="Search reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Box>
            <Box flex={1} minWidth={200} maxWidth={300}>
              <FormControl fullWidth>
                <InputLabel>Verdict</InputLabel>
                <Select
                  value={verdictFilter}
                  onChange={(e) => setVerdictFilter(e.target.value)}
                  label="Verdict"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value={Verdict.STRONG_HIRE}>Strong Hire</MenuItem>
                  <MenuItem value={Verdict.HIRE}>Hire</MenuItem>
                  <MenuItem value={Verdict.NO_HIRE}>No Hire</MenuItem>
                  <MenuItem value={Verdict.STRONG_NO_HIRE}>Strong No Hire</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box flex={1} minWidth={200} maxWidth={300}>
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

      {/* Content based on tab */}
      {tabValue === 0 && renderOverview()}
      {tabValue === 1 && renderReportsList()}
      {tabValue === 2 && (
        <Alert severity="info">
          Analytics dashboard coming soon. This will include detailed insights,
          trends, and performance metrics.
        </Alert>
      )}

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
        <MenuItem onClick={handleDownload}>
          <Download sx={{ mr: 1 }} />
          Download Report
        </MenuItem>
        <MenuItem onClick={handleShare}>
          <Share sx={{ mr: 1 }} />
          Share
        </MenuItem>
      </Menu>

      {/* View Report Dialog */}
      <Dialog
        open={viewDialogOpen}
        onClose={() => setViewDialogOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>Interview Report Details</DialogTitle>
        <DialogContent>
          {selectedReport && (
            <Box>
              <Box display="flex" flexWrap="wrap" gap={3} sx={{ mb: 3 }}>
                <Box flex={1} minWidth={200} maxWidth={300}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Overall Assessment
                      </Typography>
                      <Box display="flex" alignItems="center" gap={2} mb={2}>
                        <Rating
                          value={selectedReport.overallScore / 2}
                          precision={0.1}
                          size="medium"
                          readOnly
                        />
                        <Typography variant="h4">
                          {selectedReport.overallScore}/10
                        </Typography>
                      </Box>
                      <Chip
                        icon={getVerdictIcon(selectedReport.verdict) || undefined}
                        label={getVerdictText(selectedReport.verdict)}
                        color={getVerdictColor(selectedReport.verdict) as any}
                        size="medium"
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                        Confidence: {Math.round(selectedReport.confidence * 100)}%
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>

                <Box flex={1} minWidth={200} maxWidth={300}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Dimension Scores
                      </Typography>
                      {selectedReport.dimensionScores.map((dimension, index) => (
                        <Box key={index} sx={{ mb: 2 }}>
                          <Box display="flex" justifyContent="space-between" mb={1}>
                            <Typography variant="body2">
                              {dimension.criteriaId.replace('_', ' ').toUpperCase()}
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
                    </CardContent>
                  </Card>
                </Box>

                <Box >
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Evidence & Insights
                      </Typography>
                      <List>
                        {selectedReport.evidence.map((evidence, index) => (
                          <ListItem key={index} divider>
                            <ListItemText
                              primary={evidence.description}
                              secondary={
                                <Box>
                                  <Typography variant="body2" color="text.secondary">
                                    {evidence.content}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    Confidence: {Math.round(evidence.confidence * 100)}% • 
                                    Type: {evidence.type.replace('_', ' ')} • 
                                    Time: {evidence.timestamp}s
                                  </Typography>
                                </Box>
                              }
                            />
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>
            Close
          </Button>
          <Button variant="contained" startIcon={<Download />}>
            Download Report
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Reports;
