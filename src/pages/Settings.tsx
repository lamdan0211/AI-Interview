import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Alert,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Edit,
  Delete,
  Add,
  Upload,
  Save,
  Business,
  People,
  Security,
  Notifications,
  Palette,
  Language,
  Schedule,
} from '@mui/icons-material';
import { UserRole } from '../types';

const Settings: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [memberDialogOpen, setMemberDialogOpen] = useState(false);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<any>(null);

  // Mock data
  const organizationSettings = {
    name: 'TechCorp Vietnam',
    logo: '',
    primaryColor: '#1976d2',
    secondaryColor: '#dc004e',
    domain: 'techcorp.com',
    language: 'Vietnamese',
    timezone: 'Asia/Ho_Chi_Minh',
    retentionPolicy: 90,
    consentRequired: true,
  };

  const members = [
    {
      id: '1',
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@techcorp.com',
      role: UserRole.SUPER_ADMIN,
      avatar: '',
      joinedAt: new Date('2024-01-01'),
      lastActive: new Date('2024-01-15'),
    },
    {
      id: '2',
      name: 'Trần Thị B',
      email: 'tranthib@techcorp.com',
      role: UserRole.ADMIN,
      avatar: '',
      joinedAt: new Date('2024-01-05'),
      lastActive: new Date('2024-01-14'),
    },
    {
      id: '3',
      name: 'Lê Văn C',
      email: 'levanc@techcorp.com',
      role: UserRole.MEMBER,
      avatar: '',
      joinedAt: new Date('2024-01-10'),
      lastActive: new Date('2024-01-13'),
    },
  ];

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case UserRole.SUPER_ADMIN:
        return 'error';
      case UserRole.ADMIN:
        return 'warning';
      case UserRole.MEMBER:
        return 'info';
      default:
        return 'default';
    }
  };

  const getRoleText = (role: UserRole) => {
    switch (role) {
      case UserRole.SUPER_ADMIN:
        return 'Super Admin';
      case UserRole.ADMIN:
        return 'Admin';
      case UserRole.MEMBER:
        return 'Member';
      default:
        return 'Unknown';
    }
  };

  const renderGeneralSettings = () => (
    <Box display="flex" flexWrap="wrap" gap={3}>
      <Box  >
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Organization Information
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <Box >
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <Avatar
                    sx={{ width: 64, height: 64, bgcolor: 'primary.main' }}
                    src={organizationSettings.logo}
                  >
                    <Business />
                  </Avatar>
                  <Box>
                    <Button
                      variant="outlined"
                      startIcon={<Upload />}
                      size="small"
                    >
                      Upload Logo
                    </Button>
                    <Typography variant="caption" display="block">
                      Recommended: 200x200px
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box >
                <TextField
                  fullWidth
                  label="Organization Name"
                  value={organizationSettings.name}
                />
              </Box>
              <Box >
                <TextField
                  fullWidth
                  label="Domain (Optional)"
                  value={organizationSettings.domain}
                  placeholder="yourcompany.com"
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box  >
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Branding
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <Box  >
                <TextField
                  fullWidth
                  label="Primary Color"
                  type="color"
                  value={organizationSettings.primaryColor}
                  InputProps={{
                    style: { height: 56 },
                  }}
                />
              </Box>
              <Box  >
                <TextField
                  fullWidth
                  label="Secondary Color"
                  type="color"
                  value={organizationSettings.secondaryColor}
                  InputProps={{
                    style: { height: 56 },
                  }}
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box  >
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Language & Region
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <Box  >
                <FormControl fullWidth>
                  <InputLabel>Language</InputLabel>
                  <Select value={organizationSettings.language} label="Language">
                    <MenuItem value="Vietnamese">Vietnamese</MenuItem>
                    <MenuItem value="English">English</MenuItem>
                    <MenuItem value="Japanese">Japanese</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box  >
                <FormControl fullWidth>
                  <InputLabel>Timezone</InputLabel>
                  <Select value={organizationSettings.timezone} label="Timezone">
                    <MenuItem value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh</MenuItem>
                    <MenuItem value="Asia/Tokyo">Asia/Tokyo</MenuItem>
                    <MenuItem value="UTC">UTC</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box  >
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Privacy Settings
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <Box >
                <TextField
                  fullWidth
                  label="Data Retention (days)"
                  type="number"
                  value={organizationSettings.retentionPolicy}
                  inputProps={{ min: 30, max: 365 }}
                />
              </Box>
              <Box >
                <FormControlLabel
                  control={<Switch checked={organizationSettings.consentRequired} />}
                  label="Require consent for video recording"
                />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );

  const renderMembersSettings = () => (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h6">
          Team Members ({members.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setInviteDialogOpen(true)}
        >
          Invite Member
        </Button>
      </Box>

      <Card>
        <List>
          {members.map((member, index) => (
            <ListItem key={member.id} divider={index < members.length - 1}>
              <Avatar sx={{ mr: 2 }}>
                {member.name.split(' ').map(n => n[0]).join('')}
              </Avatar>
              <ListItemText
                primary={member.name}
                secondary={
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {member.email}
                    </Typography>
                    <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                      <Chip
                        label={getRoleText(member.role)}
                        color={getRoleColor(member.role) as any}
                        size="small"
                      />
                      <Typography variant="caption" color="text.secondary">
                        Last active: {member.lastActive.toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>
                }
              />
              <ListItemSecondaryAction>
                <IconButton
                  edge="end"
                  onClick={() => {
                    setEditingMember(member);
                    setMemberDialogOpen(true);
                  }}
                >
                  <Edit />
                </IconButton>
                {member.role !== UserRole.SUPER_ADMIN && (
                  <IconButton
                    edge="end"
                    color="error"
                    onClick={() => {
                      // Handle delete
                    }}
                  >
                    <Delete />
                  </IconButton>
                )}
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      </Card>
    </Box>
  );

  const renderSecuritySettings = () => (
    <Box display="flex" flexWrap="wrap" gap={3}>
      <Box  >
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Access Control
            </Typography>
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Require two-factor authentication"
            />
            <FormControlLabel
              control={<Switch />}
              label="Restrict access by IP address"
            />
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Session timeout after 8 hours"
            />
          </CardContent>
        </Card>
      </Box>

      <Box  >
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Data Security
            </Typography>
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Encrypt video recordings"
            />
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Secure data transmission"
            />
            <FormControlLabel
              control={<Switch />}
              label="Audit log all activities"
            />
          </CardContent>
        </Card>
      </Box>

      <Box >
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              API & Integrations
            </Typography>
            <Alert severity="info" sx={{ mb: 2 }}>
              API keys and webhook configurations are managed in the Developer section.
            </Alert>
            <Button variant="outlined" startIcon={<Security />}>
              Manage API Keys
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Settings
      </Typography>

      <Card sx={{ mb: 3 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab icon={<Business />} label="General" />
            <Tab icon={<People />} label="Members" />
            <Tab icon={<Security />} label="Security" />
            <Tab icon={<Notifications />} label="Notifications" />
          </Tabs>
        </Box>
      </Card>

      {/* Content based on tab */}
      {tabValue === 0 && renderGeneralSettings()}
      {tabValue === 1 && renderMembersSettings()}
      {tabValue === 2 && renderSecuritySettings()}
      {tabValue === 3 && (
        <Alert severity="info">
          Notification settings coming soon. You'll be able to configure
          email alerts, in-app notifications, and webhook integrations.
        </Alert>
      )}

      {/* Save Button */}
      <Box display="flex" justifyContent="flex-end" mt={3}>
        <Button
          variant="contained"
          startIcon={<Save />}
          size="large"
        >
          Save Changes
        </Button>
      </Box>

      {/* Member Dialog */}
      <Dialog
        open={memberDialogOpen}
        onClose={() => setMemberDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {editingMember ? 'Edit Member' : 'Member Details'}
        </DialogTitle>
        <DialogContent>
          {editingMember && (
            <Box display="flex" flexWrap="wrap" gap={2} sx={{ mt: 1 }}>
              <Box >
                <TextField
                  fullWidth
                  label="Name"
                  value={editingMember.name}
                />
              </Box>
              <Box >
                <TextField
                  fullWidth
                  label="Email"
                  value={editingMember.email}
                />
              </Box>
              <Box >
                <FormControl fullWidth>
                  <InputLabel>Role</InputLabel>
                  <Select
                    value={editingMember.role}
                    label="Role"
                    disabled={editingMember.role === UserRole.SUPER_ADMIN}
                  >
                    <MenuItem value={UserRole.SUPER_ADMIN}>Super Admin</MenuItem>
                    <MenuItem value={UserRole.ADMIN}>Admin</MenuItem>
                    <MenuItem value={UserRole.MEMBER}>Member</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setMemberDialogOpen(false)}>
            Cancel
          </Button>
          <Button variant="contained">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Invite Member Dialog */}
      <Dialog
        open={inviteDialogOpen}
        onClose={() => setInviteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Invite New Member</DialogTitle>
        <DialogContent>
          <Box display="flex" flexWrap="wrap" gap={2} sx={{ mt: 1 }}>
            <Box  >
              <TextField
                fullWidth
                label="First Name"
                required
              />
            </Box>
            <Box  >
              <TextField
                fullWidth
                label="Last Name"
                required
              />
            </Box>
            <Box >
              <TextField
                fullWidth
                label="Email"
                type="email"
                required
              />
            </Box>
            <Box >
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select label="Role">
                  <MenuItem value={UserRole.ADMIN}>Admin</MenuItem>
                  <MenuItem value={UserRole.MEMBER}>Member</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box >
              <TextField
                fullWidth
                label="Personal Message (Optional)"
                multiline
                rows={3}
                placeholder="Add a personal message to the invitation..."
              />
            </Box>
          </Box>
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
    </Box>
  );
};

export default Settings;
