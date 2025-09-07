import React, { useState } from 'react';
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
  ListItemIcon,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Cancel,
  Business,
  Upload,
  Language,
  Schedule,
  Security,
  Palette,
  CheckCircle,
  Add,
  Email,
  Person,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const CreateOrganization: React.FC = () => {
  const navigate = useNavigate();
  const { switchOrganization } = useApp();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    industry: '',
    size: '',
    website: '',
    logo: '',
    primaryColor: '#1976d2',
    secondaryColor: '#dc004e',
    language: 'Vietnamese',
    timezone: 'Asia/Ho_Chi_Minh',
    domain: '',
    retentionPolicy: 90,
    consentRequired: true,
    allowInvites: true,
    requireApproval: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const steps = [
    'Basic Information',
    'Branding & Appearance',
    'Settings & Preferences',
    'Review & Create',
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    setError('');
  };

  const handleNext = () => {
    if (activeStep === 0) {
      // Validate basic information
      if (!formData.name || !formData.description) {
        setError('Please fill in organization name and description');
        return;
      }
    } else if (activeStep === 1) {
      // Validate branding
      if (!formData.primaryColor || !formData.secondaryColor) {
        setError('Please select primary and secondary colors');
        return;
      }
    } else if (activeStep === 2) {
      // Validate settings
      if (!formData.language || !formData.timezone) {
        setError('Please select language and timezone');
        return;
      }
    }
    setError('');
    setActiveStep(prev => prev + 1);
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleCreate = async () => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      // Validate all required fields
      if (!formData.name || !formData.description || !formData.industry) {
        setError('Please fill in all required fields');
        return;
      }

      // Mock API call to create organization
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newOrganization = {
        id: Date.now().toString(),
        name: formData.name,
        logo: formData.logo,
        domain: formData.domain,
        settings: {
          branding: {
            logo: formData.logo,
            primaryColor: formData.primaryColor,
            secondaryColor: formData.secondaryColor,
          },
          domain: formData.domain,
          privacy: {
            retentionPolicy: formData.retentionPolicy,
            consentRequired: formData.consentRequired,
          },
          language: formData.language,
          timezone: formData.timezone,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Switch to new organization
      switchOrganization(newOrganization);
      
      setSuccess('Organization created successfully!');
      
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (err) {
      setError('Failed to create organization. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Organization Information
            </Typography>
            <TextField
              fullWidth
              label="Organization Name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              required
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              required
              sx={{ mb: 2 }}
            />
            <Box display="flex" gap={2}>
              <FormControl fullWidth>
                <InputLabel>Industry</InputLabel>
                <Select
                  value={formData.industry}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                  label="Industry"
                >
                  <MenuItem value="technology">Technology</MenuItem>
                  <MenuItem value="finance">Finance</MenuItem>
                  <MenuItem value="healthcare">Healthcare</MenuItem>
                  <MenuItem value="education">Education</MenuItem>
                  <MenuItem value="retail">Retail</MenuItem>
                  <MenuItem value="manufacturing">Manufacturing</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Company Size</InputLabel>
                <Select
                  value={formData.size}
                  onChange={(e) => handleInputChange('size', e.target.value)}
                  label="Company Size"
                >
                  <MenuItem value="1-10">1-10 employees</MenuItem>
                  <MenuItem value="11-50">11-50 employees</MenuItem>
                  <MenuItem value="51-200">51-200 employees</MenuItem>
                  <MenuItem value="201-500">201-500 employees</MenuItem>
                  <MenuItem value="500+">500+ employees</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <TextField
              fullWidth
              label="Website (Optional)"
              value={formData.website}
              onChange={(e) => handleInputChange('website', e.target.value)}
              sx={{ mt: 2 }}
            />
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Branding & Appearance
            </Typography>
            <Box display="flex" alignItems="center" gap={2} mb={3}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: formData.primaryColor,
                  fontSize: '2rem',
                }}
              >
                {formData.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h6">{formData.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Preview of your organization logo
                </Typography>
              </Box>
            </Box>
            <Box display="flex" gap={2} mb={3}>
              <TextField
                fullWidth
                label="Primary Color"
                type="color"
                value={formData.primaryColor}
                onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                InputProps={{
                  startAdornment: <Palette sx={{ mr: 1 }} />,
                }}
              />
              <TextField
                fullWidth
                label="Secondary Color"
                type="color"
                value={formData.secondaryColor}
                onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                InputProps={{
                  startAdornment: <Palette sx={{ mr: 1 }} />,
                }}
              />
            </Box>
            <Button
              variant="outlined"
              startIcon={<Upload />}
              sx={{ mb: 2 }}
            >
              Upload Logo
            </Button>
            <TextField
              fullWidth
              label="Custom Domain (Optional)"
              value={formData.domain}
              onChange={(e) => handleInputChange('domain', e.target.value)}
              placeholder="yourcompany.ai-interviewer.com"
            />
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Settings & Preferences
            </Typography>
            <Box display="flex" gap={2} mb={3}>
              <FormControl fullWidth>
                <InputLabel>Language</InputLabel>
                <Select
                  value={formData.language}
                  onChange={(e) => handleInputChange('language', e.target.value)}
                  label="Language"
                >
                  <MenuItem value="Vietnamese">Vietnamese</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Chinese">Chinese</MenuItem>
                  <MenuItem value="Japanese">Japanese</MenuItem>
                  <MenuItem value="Korean">Korean</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Timezone</InputLabel>
                <Select
                  value={formData.timezone}
                  onChange={(e) => handleInputChange('timezone', e.target.value)}
                  label="Timezone"
                >
                  <MenuItem value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh (GMT+7)</MenuItem>
                  <MenuItem value="Asia/Bangkok">Asia/Bangkok (GMT+7)</MenuItem>
                  <MenuItem value="Asia/Singapore">Asia/Singapore (GMT+8)</MenuItem>
                  <MenuItem value="Asia/Tokyo">Asia/Tokyo (GMT+9)</MenuItem>
                  <MenuItem value="UTC">UTC (GMT+0)</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1" gutterBottom>
              Privacy Settings
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.consentRequired}
                    onChange={(e) => handleInputChange('consentRequired', e.target.checked)}
                  />
                }
                label="Require consent for video recording"
              />
              <FormControl fullWidth>
                <InputLabel>Data Retention Policy</InputLabel>
                <Select
                  value={formData.retentionPolicy}
                  onChange={(e) => handleInputChange('retentionPolicy', e.target.value)}
                  label="Data Retention Policy"
                >
                  <MenuItem value={30}>30 days</MenuItem>
                  <MenuItem value={90}>90 days</MenuItem>
                  <MenuItem value={180}>180 days</MenuItem>
                  <MenuItem value={365}>1 year</MenuItem>
                  <MenuItem value={0}>Never delete</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1" gutterBottom>
              Member Management
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.allowInvites}
                    onChange={(e) => handleInputChange('allowInvites', e.target.checked)}
                  />
                }
                label="Allow members to invite others"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.requireApproval}
                    onChange={(e) => handleInputChange('requireApproval', e.target.checked)}
                  />
                }
                label="Require approval for new members"
              />
            </Box>
          </Box>
        );

      case 3:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Review Your Organization
            </Typography>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Basic Information
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Name: {formData.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Description: {formData.description}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Industry: {formData.industry || 'Not specified'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Size: {formData.size || 'Not specified'}
              </Typography>
            </Paper>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Branding
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: formData.primaryColor,
                    borderRadius: 1,
                  }}
                />
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: formData.secondaryColor,
                    borderRadius: 1,
                  }}
                />
                <Typography variant="body2" color="text.secondary">
                  Primary: {formData.primaryColor} | Secondary: {formData.secondaryColor}
                </Typography>
              </Box>
            </Paper>
            <Paper sx={{ p: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Settings
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Language: {formData.language}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Timezone: {formData.timezone}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Data Retention: {formData.retentionPolicy} days
              </Typography>
            </Paper>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={() => navigate('/dashboard')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Box flex={1}>
          <Typography variant="h4" component="h1">
            Create Organization
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            Set up your new organization and invite team members
          </Typography>
        </Box>
      </Box>

      {/* Stepper */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          {renderStepContent(activeStep)}

          <Box display="flex" justifyContent="space-between" mt={4}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
            >
              Back
            </Button>
            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleCreate}
                disabled={isLoading}
                startIcon={<CheckCircle />}
              >
                {isLoading ? 'Creating...' : 'Create Organization'}
              </Button>
            ) : (
              <Button variant="contained" onClick={handleNext}>
                Next
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CreateOrganization;
