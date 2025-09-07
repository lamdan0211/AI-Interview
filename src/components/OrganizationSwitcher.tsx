import React, { useState } from 'react';
import {
  Box,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Business,
  Add,
  Check,
  ArrowDropDown,
  ViewList,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Organization } from '../types';

interface OrganizationWithPersonal extends Organization {
  isPersonal?: boolean;
}

const OrganizationSwitcher: React.FC = () => {
  const navigate = useNavigate();
  const { state, switchOrganization } = useApp();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  // Mock data - in real app, this would come from API
  const organizations: OrganizationWithPersonal[] = [
    {
      id: '1',
      name: 'My Personal Organization',
      logo: '',
      isPersonal: true,
      domain: '',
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
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'TechCorp Vietnam',
      logo: '',
      isPersonal: false,
      domain: '',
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
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      name: 'StartupXYZ',
      logo: '',
      isPersonal: false,
      domain: '',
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
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSwitchOrganization = (org: OrganizationWithPersonal) => {
    // Convert to Organization type by removing isPersonal
    const { isPersonal, ...organization } = org;
    switchOrganization(organization);
    handleClose();
  };

  const currentOrg = state.currentOrganization || organizations[0];

  return (
    <Box>
      <Button
        onClick={handleClick}
        startIcon={<Business />}
        endIcon={<ArrowDropDown />}
        sx={{
          color: 'white',
          textTransform: 'none',
          justifyContent: 'flex-start',
          minWidth: 200,
        }}
      >
        <Box display="flex" alignItems="center" width="100%">
          <Avatar
            sx={{
              width: 24,
              height: 24,
              mr: 1,
              bgcolor: 'primary.main',
              fontSize: '0.875rem',
            }}
          >
            {currentOrg.name.charAt(0)}
          </Avatar>
          <Box flex={1} textAlign="left">
            <Typography variant="body2" noWrap>
              {currentOrg.name}
            </Typography>
            {(currentOrg as OrganizationWithPersonal).isPersonal && (
              <Chip
                label="Personal"
                size="small"
                color="secondary"
                sx={{ height: 16, fontSize: '0.625rem' }}
              />
            )}
          </Box>
        </Box>
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            minWidth: 280,
            maxHeight: 400,
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Switch Organization
          </Typography>
        </Box>
        <Divider />
        
        {/* Recent Organizations (max 3) */}
        {organizations.slice(0, 3).map((org) => (
          <MenuItem
            key={org.id}
            onClick={() => handleSwitchOrganization(org)}
            selected={org.id === currentOrg.id}
            sx={{ py: 1.5 }}
          >
            <ListItemIcon>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: 'primary.main',
                  fontSize: '0.875rem',
                }}
              >
                {org.name.charAt(0)}
              </Avatar>
            </ListItemIcon>
            <ListItemText
              primary={org.name}
              secondary={org.isPersonal ? 'Personal' : 'Organization'}
            />
            {org.id === currentOrg.id && (
              <Check color="primary" fontSize="small" />
            )}
          </MenuItem>
        ))}

        <Divider />
        
        <MenuItem onClick={() => { handleClose(); navigate('/organizations'); }}>
          <ListItemIcon>
            <ViewList fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="View All Organizations" />
        </MenuItem>
        
        <MenuItem onClick={() => { handleClose(); navigate('/organizations/create'); }}>
          <ListItemIcon>
            <Add fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Create Organization" />
        </MenuItem>
        
        <MenuItem onClick={() => { handleClose(); navigate('/organizations/join'); }}>
          <ListItemIcon>
            <Business fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Join Organization" />
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default OrganizationSwitcher;
