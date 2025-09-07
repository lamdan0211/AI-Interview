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
  Avatar,
  Tooltip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Divider,
  Alert,
  Paper,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Add,
  MoreVert,
  Business,
  Edit,
  Delete,
  Settings,
  People,
  Language,
  Schedule,
  Security,
  Palette,
  CheckCircle,
  ArrowBack,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Organization } from '../types';

interface OrganizationWithStats extends Organization {
  memberCount: number;
  interviewCount: number;
  isPersonal: boolean;
  isActive: boolean;
  lastActivity: Date;
}

const Organizations: React.FC = () => {
  const navigate = useNavigate();
  const { state, switchOrganization } = useApp();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedOrg, setSelectedOrg] = useState<OrganizationWithStats | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Mock data - in real app, this would come from API
  const organizations: OrganizationWithStats[] = [
    {
      id: '1',
      name: 'My Personal Organization',
      logo: '',
      domain: '',
      isPersonal: true,
      isActive: true,
      memberCount: 1,
      interviewCount: 5,
      lastActivity: new Date('2024-01-15'),
      settings: {
        branding: {
          logo: '',
          primaryColor: '#1976d2',
          secondaryColor: '#dc004e',
        },
        domain: '',
        privacy: {
          retentionPolicy: 90,
          consentRequired: true,
        },
        language: 'Vietnamese',
        timezone: 'Asia/Ho_Chi_Minh',
      },
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      name: 'TechCorp Vietnam',
      logo: '',
      domain: 'techcorp.ai-interviewer.com',
      isPersonal: false,
      isActive: true,
      memberCount: 12,
      interviewCount: 45,
      lastActivity: new Date('2024-01-14'),
      settings: {
        branding: {
          logo: '',
          primaryColor: '#2e7d32',
          secondaryColor: '#ff6f00',
        },
        domain: 'techcorp.ai-interviewer.com',
        privacy: {
          retentionPolicy: 180,
          consentRequired: true,
        },
        language: 'English',
        timezone: 'Asia/Ho_Chi_Minh',
      },
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-14'),
    },
    {
      id: '3',
      name: 'StartupXYZ',
      logo: '',
      domain: '',
      isPersonal: false,
      isActive: false,
      memberCount: 3,
      interviewCount: 8,
      lastActivity: new Date('2024-01-10'),
      settings: {
        branding: {
          logo: '',
          primaryColor: '#9c27b0',
          secondaryColor: '#f50057',
        },
        domain: '',
        privacy: {
          retentionPolicy: 90,
          consentRequired: true,
        },
        language: 'Vietnamese',
        timezone: 'Asia/Ho_Chi_Minh',
      },
      createdAt: new Date('2024-01-08'),
      updatedAt: new Date('2024-01-10'),
    },
    {
      id: '4',
      name: 'Global Tech Solutions',
      logo: '',
      domain: 'globaltech.ai-interviewer.com',
      isPersonal: false,
      isActive: true,
      memberCount: 25,
      interviewCount: 120,
      lastActivity: new Date('2024-01-16'),
      settings: {
        branding: {
          logo: '',
          primaryColor: '#1565c0',
          secondaryColor: '#ff9800',
        },
        domain: 'globaltech.ai-interviewer.com',
        privacy: {
          retentionPolicy: 365,
          consentRequired: true,
        },
        language: 'English',
        timezone: 'UTC',
      },
      createdAt: new Date('2023-12-15'),
      updatedAt: new Date('2024-01-16'),
    },
  ];

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, org: OrganizationWithStats) => {
    setAnchorEl(event.currentTarget);
    setSelectedOrg(org);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedOrg(null);
  };

  const handleSwitchOrganization = (org: OrganizationWithStats) => {
    switchOrganization(org);
    handleMenuClose();
  };

  const handleEditOrganization = () => {
    if (selectedOrg) {
      navigate(`/organizations/${selectedOrg.id}/edit`);
    }
    handleMenuClose();
  };

  const handleDeleteOrganization = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const handleConfirmDelete = () => {
    // Handle delete logic
    setDeleteDialogOpen(false);
  };

  const handleCreateOrganization = () => {
    navigate('/organizations/create');
  };

  const filteredOrganizations = organizations.filter(org => {
    const matchesSearch = 
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.domain?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = 
      filterType === 'all' || 
      (filterType === 'personal' && org.isPersonal) ||
      (filterType === 'active' && org.isActive) ||
      (filterType === 'inactive' && !org.isActive);
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (org: OrganizationWithStats) => {
    if (org.isPersonal) return 'secondary';
    return org.isActive ? 'success' : 'default';
  };

  const getStatusText = (org: OrganizationWithStats) => {
    if (org.isPersonal) return 'Personal';
    return org.isActive ? 'Active' : 'Inactive';
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Organizations
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateOrganization}
        >
          Create Organization
        </Button>
      </Box>

      {/* Search and Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={2} alignItems="center">
            <Box flex={1} width="100%">
              <TextField
                fullWidth
                placeholder="Search organizations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Box>
            <Box minWidth={150}>
              <TextField
                fullWidth
                select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                label="Filter"
              >
                <MenuItem value="all">All Organizations</MenuItem>
                <MenuItem value="personal">Personal</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </TextField>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Organizations List */}
      <Box display="flex" flexWrap="wrap" gap={3}>
        {filteredOrganizations.map((org) => (
          <Box key={org.id} sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(33.333% - 16px)' }, minWidth: 300 }}>
            <Card 
              sx={{ 
                height: '100%',
                cursor: 'pointer',
                '&:hover': {
                  boxShadow: 4,
                },
                border: org.id === state.currentOrganization?.id ? 2 : 1,
                borderColor: org.id === state.currentOrganization?.id ? 'primary.main' : 'divider',
              }}
              onClick={() => handleSwitchOrganization(org)}
            >
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        bgcolor: org.settings.branding.primaryColor,
                        fontSize: '1.25rem',
                      }}
                    >
                      {org.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" noWrap>
                        {org.name}
                      </Typography>
                      <Chip
                        label={getStatusText(org)}
                        color={getStatusColor(org) as any}
                        size="small"
                      />
                    </Box>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMenuOpen(e, org);
                    }}
                  >
                    <MoreVert />
                  </IconButton>
                </Box>

                {org.domain && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {org.domain}
                  </Typography>
                )}

                <Box display="flex" justifyContent="space-between" mb={2}>
                  <Box textAlign="center">
                    <Typography variant="h6" color="primary">
                      {org.memberCount}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Members
                    </Typography>
                  </Box>
                  <Box textAlign="center">
                    <Typography variant="h6" color="primary">
                      {org.interviewCount}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Interviews
                    </Typography>
                  </Box>
                  <Box textAlign="center">
                    <Typography variant="body2" color="text.secondary">
                      {org.lastActivity.toLocaleDateString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Last Activity
                    </Typography>
                  </Box>
                </Box>

                {org.id === state.currentOrganization?.id && (
                  <Box display="flex" alignItems="center" gap={1} mt={2}>
                    <CheckCircle color="primary" fontSize="small" />
                    <Typography variant="body2" color="primary">
                      Current Organization
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => selectedOrg && handleSwitchOrganization(selectedOrg)}>
          <CheckCircle sx={{ mr: 1 }} />
          Switch to Organization
        </MenuItem>
        <MenuItem onClick={handleEditOrganization}>
          <Edit sx={{ mr: 1 }} />
          Edit Organization
        </MenuItem>
        <MenuItem onClick={() => selectedOrg && navigate(`/organizations/${selectedOrg.id}/settings`)}>
          <Settings sx={{ mr: 1 }} />
          Organization Settings
        </MenuItem>
        <MenuItem onClick={() => selectedOrg && navigate(`/organizations/${selectedOrg.id}/members`)}>
          <People sx={{ mr: 1 }} />
          Manage Members
        </MenuItem>
        {selectedOrg && !selectedOrg.isPersonal && (
          <MenuItem onClick={handleDeleteOrganization} sx={{ color: 'error.main' }}>
            <Delete sx={{ mr: 1 }} />
            Delete Organization
          </MenuItem>
        )}
      </Menu>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Delete Organization</DialogTitle>
        <DialogContent>
          <Typography variant="body1" gutterBottom>
            Are you sure you want to delete this organization? This action cannot be undone.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This will permanently remove all data associated with {selectedOrg?.name}.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            color="error"
            onClick={handleConfirmDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Organizations;
