import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  TextField,
  
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Switch,
  FormControlLabel,
  Chip,
  Alert,
  Tabs,
  Tab,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  LocationOn,
  Business,
  CalendarToday,
  Edit,
  Save,
  Cancel,
  Security,
  Notifications,
  Language,
  Palette,
  Lock,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import { useApp } from '../contexts/AppContext';

const Profile: React.FC = () => {
  const { state } = useApp();
  const [tabValue, setTabValue] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [changePasswordDialog, setChangePasswordDialog] = useState(false);
  
  // Mock user data
  const user = {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@ai-interviewer.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    company: 'AI Interviewer Inc.',
    role: 'Admin',
    joinDate: '2024-01-15',
    avatar: null,
    bio: 'Experienced HR professional with expertise in AI-driven recruitment processes.',
    timezone: 'PST (UTC-8)',
    language: 'English',
    theme: 'Light',
    notifications: {
      email: true,
      push: true,
      sms: false,
      weekly: true,
    },
    security: {
      twoFactor: true,
      loginAlerts: true,
      sessionTimeout: 30,
    },
  };

  const [formData, setFormData] = useState(user);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleBooleanChange = (field: string, value: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNestedChange = (parentField: string, childField: string, value: boolean) => {
    setFormData(prev => {
      const currentParent = prev[parentField as keyof typeof prev] as any;
      return {
        ...prev,
        [parentField]: {
          ...currentParent,
          [childField]: value,
        },
      };
    });
  };

  const handleSave = () => {
    // Handle save logic
    setEditMode(false);
  };

  const handleCancel = () => {
    setFormData(user);
    setEditMode(false);
  };

  const renderPersonalInfo = () => (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6">Personal Information</Typography>
          {!editMode ? (
            <Button
              startIcon={<Edit />}
              onClick={() => setEditMode(true)}
              variant="outlined"
            >
              Edit
            </Button>
          ) : (
            <Box display="flex" gap={1}>
              <Button
                startIcon={<Save />}
                onClick={handleSave}
                variant="contained"
                color="primary"
              >
                Save
              </Button>
              <Button
                startIcon={<Cancel />}
                onClick={handleCancel}
                variant="outlined"
              >
                Cancel
              </Button>
            </Box>
          )}
        </Box>

        <Box display="flex" alignItems="center" gap={3} mb={3}>
          <Avatar
            sx={{ width: 80, height: 80 }}
            src={formData.avatar || undefined}
          >
            {formData.firstName[0]}{formData.lastName[0]}
          </Avatar>
          <Box>
            <Typography variant="h5" gutterBottom>
              {formData.firstName} {formData.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {formData.role} • {formData.company}
            </Typography>
            <Chip label="Active" color="success" size="small" />
          </Box>
        </Box>

        <Box display="flex" flexWrap="wrap" gap={3}>
          <Box flex={1} minWidth={300} maxWidth={400}>
            <TextField
              fullWidth
              label="First Name"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              disabled={!editMode}
            />
          </Box>
          <Box flex={1} minWidth={300} maxWidth={400}>
            <TextField
              fullWidth
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              disabled={!editMode}
            />
          </Box>
          <Box flex={1} minWidth={300} maxWidth={400}>
            <TextField
              fullWidth
              label="Email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              disabled={!editMode}
              InputProps={{
                startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />
          </Box>
          <Box flex={1} minWidth={300} maxWidth={400}>
            <TextField
              fullWidth
              label="Phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              disabled={!editMode}
              InputProps={{
                startAdornment: <Phone sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />
          </Box>
          <Box flex={1} minWidth={300} maxWidth={400}>
            <TextField
              fullWidth
              label="Location"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              disabled={!editMode}
              InputProps={{
                startAdornment: <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />
          </Box>
          <Box flex={1} minWidth={300} maxWidth={400}>
            <TextField
              fullWidth
              label="Company"
              value={formData.company}
              onChange={(e) => handleInputChange('company', e.target.value)}
              disabled={!editMode}
              InputProps={{
                startAdornment: <Business sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />
          </Box>
          <Box width="100%">
            <TextField
              fullWidth
              label="Bio"
              value={formData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              disabled={!editMode}
              multiline
              rows={3}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  const renderAccountSettings = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Account Settings
        </Typography>
        
        <List>
          <ListItem>
            <ListItemIcon>
              <CalendarToday />
            </ListItemIcon>
            <ListItemText
              primary="Member since"
              secondary={new Date(formData.joinDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            />
          </ListItem>
          
          <ListItem>
            <ListItemIcon>
              <Language />
            </ListItemIcon>
            <ListItemText
              primary="Language"
              secondary={formData.language}
            />
            <Button size="small" variant="outlined">
              Change
            </Button>
          </ListItem>
          
          <ListItem>
            <ListItemIcon>
              <Palette />
            </ListItemIcon>
            <ListItemText
              primary="Theme"
              secondary={formData.theme}
            />
            <Button size="small" variant="outlined">
              Change
            </Button>
          </ListItem>
          
          <ListItem>
            <ListItemIcon>
              <Security />
            </ListItemIcon>
            <ListItemText
              primary="Password"
              secondary="Last changed 3 months ago"
            />
            <Button 
              size="small" 
              variant="outlined"
              onClick={() => setChangePasswordDialog(true)}
            >
              Change
            </Button>
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );

  const renderNotifications = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Notification Preferences
        </Typography>
        
        <List>
          <ListItem>
            <ListItemIcon>
              <Email />
            </ListItemIcon>
            <ListItemText
              primary="Email Notifications"
              secondary="Receive notifications via email"
            />
            <Switch
              checked={formData.notifications.email}
              onChange={(e) => handleNestedChange('notifications', 'email', e.target.checked)}
            />
          </ListItem>
          
          <ListItem>
            <ListItemIcon>
              <Notifications />
            </ListItemIcon>
            <ListItemText
              primary="Push Notifications"
              secondary="Receive push notifications in browser"
            />
            <Switch
              checked={formData.notifications.push}
              onChange={(e) => handleNestedChange('notifications', 'push', e.target.checked)}
            />
          </ListItem>
          
          <ListItem>
            <ListItemIcon>
              <Phone />
            </ListItemIcon>
            <ListItemText
              primary="SMS Notifications"
              secondary="Receive notifications via SMS"
            />
            <Switch
              checked={formData.notifications.sms}
              onChange={(e) => handleNestedChange('notifications', 'sms', e.target.checked)}
            />
          </ListItem>
          
          <ListItem>
            <ListItemIcon>
              <CalendarToday />
            </ListItemIcon>
            <ListItemText
              primary="Weekly Summary"
              secondary="Receive weekly activity summary"
            />
            <Switch
              checked={formData.notifications.weekly}
              onChange={(e) => handleNestedChange('notifications', 'weekly', e.target.checked)}
            />
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );

  const renderSecurity = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Security Settings
        </Typography>
        
        <List>
          <ListItem>
            <ListItemIcon>
              <Lock />
            </ListItemIcon>
            <ListItemText
              primary="Two-Factor Authentication"
              secondary="Add an extra layer of security to your account"
            />
            <Switch
              checked={formData.security.twoFactor}
              onChange={(e) => handleNestedChange('security', 'twoFactor', e.target.checked)}
            />
          </ListItem>
          
          <ListItem>
            <ListItemIcon>
              <Security />
            </ListItemIcon>
            <ListItemText
              primary="Login Alerts"
              secondary="Get notified when someone logs into your account"
            />
            <Switch
              checked={formData.security.loginAlerts}
              onChange={(e) => handleNestedChange('security', 'loginAlerts', e.target.checked)}
            />
          </ListItem>
          
          <ListItem>
            <ListItemIcon>
              <CalendarToday />
            </ListItemIcon>
            <ListItemText
              primary="Session Timeout"
              secondary={`${formData.security.sessionTimeout} minutes`}
            />
            <Button size="small" variant="outlined">
              Change
            </Button>
          </ListItem>
        </List>
        
        <Alert severity="info" sx={{ mt: 2 }}>
          For your security, we recommend enabling two-factor authentication and login alerts.
        </Alert>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Profile Settings
      </Typography>
      
      <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} sx={{ mb: 3 }}>
        <Tab label="Personal Info" />
        <Tab label="Account" />
        <Tab label="Notifications" />
        <Tab label="Security" />
      </Tabs>

      {tabValue === 0 && renderPersonalInfo()}
      {tabValue === 1 && renderAccountSettings()}
      {tabValue === 2 && renderNotifications()}
      {tabValue === 3 && renderSecurity()}

      {/* Change Password Dialog */}
      <Dialog
        open={changePasswordDialog}
        onClose={() => setChangePasswordDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Change Password</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Current Password"
            type={showPassword ? 'text' : 'password'}
            margin="normal"
            InputProps={{
              endAdornment: (
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              ),
            }}
          />
          <TextField
            fullWidth
            label="New Password"
            type={showPassword ? 'text' : 'password'}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Confirm New Password"
            type={showPassword ? 'text' : 'password'}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setChangePasswordDialog(false)}>
            Cancel
          </Button>
          <Button variant="contained">
            Change Password
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Profile;
