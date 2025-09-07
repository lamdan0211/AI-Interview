import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Alert,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Save,
  Publish,
  ArrowBack,
  QuestionMark,
  Assessment,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Question, QuestionType, EvaluationCriteria } from '../types';

const CreateInterview: React.FC = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [interviewData, setInterviewData] = useState({
    name: '',
    description: '',
    duration: 30,
    language: 'Vietnamese',
    askCvQuestions: true,
    cvQuestionDuration: 5,
  });
  const [questions, setQuestions] = useState<Question[]>([]);
  const [evaluationCriteria, setEvaluationCriteria] = useState<EvaluationCriteria[]>([]);
  const [questionDialogOpen, setQuestionDialogOpen] = useState(false);
  const [criteriaDialogOpen, setCriteriaDialogOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [editingCriteria, setEditingCriteria] = useState<EvaluationCriteria | null>(null);

  const steps = [
    'Basic Information',
    'Questions Setup',
    'Evaluation Criteria',
    'Review & Publish',
  ];

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const handleInputChange = (field: string, value: any) => {
    setInterviewData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddQuestion = () => {
    setEditingQuestion(null);
    setQuestionDialogOpen(true);
  };

  const handleEditQuestion = (question: Question) => {
    setEditingQuestion(question);
    setQuestionDialogOpen(true);
  };

  const handleDeleteQuestion = (questionId: string) => {
    setQuestions(prev => prev.filter(q => q.id !== questionId));
  };

  const handleSaveQuestion = (questionData: Partial<Question>) => {
    if (editingQuestion) {
      setQuestions(prev => prev.map(q => 
        q.id === editingQuestion.id ? { ...q, ...questionData } : q
      ));
    } else {
      const newQuestion: Question = {
        id: `q${Date.now()}`,
        text: questionData.text || '',
        type: questionData.type || QuestionType.VIDEO,
        order: questions.length + 1,
        timeLimit: questionData.timeLimit || 120,
        required: questionData.required !== false,
      };
      setQuestions(prev => [...prev, newQuestion]);
    }
    setQuestionDialogOpen(false);
    setEditingQuestion(null);
  };

  const handleAddCriteria = () => {
    setEditingCriteria(null);
    setCriteriaDialogOpen(true);
  };

  const handleEditCriteria = (criteria: EvaluationCriteria) => {
    setEditingCriteria(criteria);
    setCriteriaDialogOpen(true);
  };

  const handleDeleteCriteria = (criteriaId: string) => {
    setEvaluationCriteria(prev => prev.filter(c => c.id !== criteriaId));
  };

  const handleSaveCriteria = (criteriaData: Partial<EvaluationCriteria>) => {
    if (editingCriteria) {
      setEvaluationCriteria(prev => prev.map(c => 
        c.id === editingCriteria.id ? { ...c, ...criteriaData } : c
      ));
    } else {
      const newCriteria: EvaluationCriteria = {
        id: `c${Date.now()}`,
        name: criteriaData.name || '',
        description: criteriaData.description || '',
        weight: criteriaData.weight || 25,
        rubric: criteriaData.rubric || [],
      };
      setEvaluationCriteria(prev => [...prev, newCriteria]);
    }
    setCriteriaDialogOpen(false);
    setEditingCriteria(null);
  };

  const handlePublish = () => {
    // Handle publish logic
    console.log('Publishing interview:', { interviewData, questions, evaluationCriteria });
    navigate('/interviews');
  };

  const renderBasicInfo = () => (
    <Box>
      <Typography variant="h6" gutterBottom>
        Interview Basic Information
      </Typography>
      <Box display="flex" flexWrap="wrap" gap={3}>
        <Box >
          <TextField
            fullWidth
            label="Interview Name"
            value={interviewData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="e.g., Frontend Developer Interview"
            required
          />
        </Box>
        <Box >
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={interviewData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Describe the interview purpose and requirements"
          />
        </Box>
        <Box  >
          <TextField
            fullWidth
            label="Duration (minutes)"
            type="number"
            value={interviewData.duration}
            onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
            inputProps={{ min: 5, max: 120 }}
          />
        </Box>
        <Box  >
          <FormControl fullWidth>
            <InputLabel>Language</InputLabel>
            <Select
              value={interviewData.language}
              onChange={(e) => handleInputChange('language', e.target.value)}
              label="Language"
            >
              <MenuItem value="Vietnamese">Vietnamese</MenuItem>
              <MenuItem value="English">English</MenuItem>
              <MenuItem value="Japanese">Japanese</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Box >
          <FormControlLabel
            control={
              <Switch
                checked={interviewData.askCvQuestions}
                onChange={(e) => handleInputChange('askCvQuestions', e.target.checked)}
              />
            }
            label="Ask questions about candidate's CV"
          />
        </Box>
        {interviewData.askCvQuestions && (
          <Box  >
            <TextField
              fullWidth
              label="CV Question Duration (minutes)"
              type="number"
              value={interviewData.cvQuestionDuration}
              onChange={(e) => handleInputChange('cvQuestionDuration', parseInt(e.target.value))}
              inputProps={{ min: 1, max: 15 }}
            />
          </Box>
        )}
      </Box>
    </Box>
  );

  const renderQuestions = () => (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">
          Interview Questions ({questions.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddQuestion}
        >
          Add Question
        </Button>
      </Box>
      
      {questions.length === 0 ? (
        <Alert severity="info">
          No questions added yet. Click "Add Question" to get started.
        </Alert>
      ) : (
        <List>
          {questions.map((question, index) => (
            <ListItem key={question.id} divider>
              <ListItemText
                primary={`${index + 1}. ${question.text}`}
                secondary={`${question.type} • ${question.timeLimit}s • ${question.required ? 'Required' : 'Optional'}`}
              />
              <ListItemSecondaryAction>
                <IconButton
                  edge="end"
                  onClick={() => handleEditQuestion(question)}
                >
                  <Edit />
                </IconButton>
                <IconButton
                  edge="end"
                  onClick={() => handleDeleteQuestion(question.id)}
                >
                  <Delete />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );

  const renderEvaluationCriteria = () => (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">
          Evaluation Criteria ({evaluationCriteria.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddCriteria}
        >
          Add Criteria
        </Button>
      </Box>
      
      {evaluationCriteria.length === 0 ? (
        <Alert severity="info">
          No evaluation criteria added yet. Click "Add Criteria" to get started.
        </Alert>
      ) : (
        <List>
          {evaluationCriteria.map((criteria) => (
            <ListItem key={criteria.id} divider>
              <ListItemText
                primary={criteria.name}
                secondary={`${criteria.description} • Weight: ${criteria.weight}%`}
              />
              <ListItemSecondaryAction>
                <IconButton
                  edge="end"
                  onClick={() => handleEditCriteria(criteria)}
                >
                  <Edit />
                </IconButton>
                <IconButton
                  edge="end"
                  onClick={() => handleDeleteCriteria(criteria.id)}
                >
                  <Delete />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );

  const renderReview = () => (
    <Box>
      <Typography variant="h6" gutterBottom>
        Review Interview Setup
      </Typography>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Basic Information
          </Typography>
          <Typography><strong>Name:</strong> {interviewData.name}</Typography>
          <Typography><strong>Description:</strong> {interviewData.description}</Typography>
          <Typography><strong>Duration:</strong> {interviewData.duration} minutes</Typography>
          <Typography><strong>Language:</strong> {interviewData.language}</Typography>
          <Typography><strong>CV Questions:</strong> {interviewData.askCvQuestions ? 'Yes' : 'No'}</Typography>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Questions ({questions.length})
          </Typography>
          {questions.map((question, index) => (
            <Typography key={question.id} variant="body2">
              {index + 1}. {question.text}
            </Typography>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Evaluation Criteria ({evaluationCriteria.length})
          </Typography>
          {evaluationCriteria.map((criteria) => (
            <Typography key={criteria.id} variant="body2">
              • {criteria.name} ({criteria.weight}%)
            </Typography>
          ))}
        </CardContent>
      </Card>
    </Box>
  );

  return (
    <Box>
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={() => navigate('/interviews')} sx={{ mr: 1 }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" component="h1">
          Create Interview
        </Typography>
      </Box>

      <Stepper activeStep={activeStep} orientation="vertical">
        <Step>
          <StepLabel>Basic Information</StepLabel>
          <StepContent>
            {renderBasicInfo()}
            <Box sx={{ mb: 2 }}>
              <Button
                variant="contained"
                onClick={handleNext}
                sx={{ mt: 1, mr: 1 }}
              >
                Continue
              </Button>
            </Box>
          </StepContent>
        </Step>

        <Step>
          <StepLabel>Questions Setup</StepLabel>
          <StepContent>
            {renderQuestions()}
            <Box sx={{ mb: 2 }}>
              <Button
                variant="contained"
                onClick={handleNext}
                sx={{ mt: 1, mr: 1 }}
              >
                Continue
              </Button>
              <Button onClick={handleBack}>
                Back
              </Button>
            </Box>
          </StepContent>
        </Step>

        <Step>
          <StepLabel>Evaluation Criteria</StepLabel>
          <StepContent>
            {renderEvaluationCriteria()}
            <Box sx={{ mb: 2 }}>
              <Button
                variant="contained"
                onClick={handleNext}
                sx={{ mt: 1, mr: 1 }}
              >
                Continue
              </Button>
              <Button onClick={handleBack}>
                Back
              </Button>
            </Box>
          </StepContent>
        </Step>

        <Step>
          <StepLabel>Review & Publish</StepLabel>
          <StepContent>
            {renderReview()}
            <Box sx={{ mb: 2 }}>
              <Button
                variant="contained"
                onClick={handlePublish}
                startIcon={<Publish />}
                sx={{ mt: 1, mr: 1 }}
              >
                Publish Interview
              </Button>
              <Button
                onClick={handleBack}
                startIcon={<Save />}
                sx={{ mt: 1, mr: 1 }}
              >
                Save as Draft
              </Button>
              <Button onClick={handleBack}>
                Back
              </Button>
            </Box>
          </StepContent>
        </Step>
      </Stepper>

      {/* Question Dialog */}
      <QuestionDialog
        open={questionDialogOpen}
        onClose={() => setQuestionDialogOpen(false)}
        onSave={handleSaveQuestion}
        question={editingQuestion}
      />

      {/* Criteria Dialog */}
      <CriteriaDialog
        open={criteriaDialogOpen}
        onClose={() => setCriteriaDialogOpen(false)}
        onSave={handleSaveCriteria}
        criteria={editingCriteria}
      />
    </Box>
  );
};

// Question Dialog Component
const QuestionDialog: React.FC<{
  open: boolean;
  onClose: () => void;
  onSave: (data: Partial<Question>) => void;
  question?: Question | null;
}> = ({ open, onClose, onSave, question }) => {
  const [formData, setFormData] = useState({
    text: question?.text || '',
    type: question?.type || QuestionType.VIDEO,
    timeLimit: question?.timeLimit || 120,
    required: question?.required !== false,
  });

  const handleSave = () => {
    onSave(formData);
    setFormData({
      text: '',
      type: QuestionType.VIDEO,
      timeLimit: 120,
      required: true,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {question ? 'Edit Question' : 'Add Question'}
      </DialogTitle>
      <DialogContent>
        <Box display="flex" flexWrap="wrap" gap={2} sx={{ mt: 1 }}>
          <Box >
            <TextField
              fullWidth
              label="Question Text"
              multiline
              rows={3}
              value={formData.text}
              onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
              placeholder="Enter your question here..."
            />
          </Box>
          <Box  >
            <FormControl fullWidth>
              <InputLabel>Question Type</InputLabel>
              <Select
                value={formData.type}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as QuestionType }))}
                label="Question Type"
              >
                <MenuItem value={QuestionType.VIDEO}>Video Response</MenuItem>
                <MenuItem value={QuestionType.AUDIO}>Audio Response</MenuItem>
                <MenuItem value={QuestionType.TEXT}>Text Response</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box  >
            <TextField
              fullWidth
              label="Time Limit (seconds)"
              type="number"
              value={formData.timeLimit}
              onChange={(e) => setFormData(prev => ({ ...prev, timeLimit: parseInt(e.target.value) }))}
              inputProps={{ min: 30, max: 600 }}
            />
          </Box>
          <Box >
            <FormControlLabel
              control={
                <Switch
                  checked={formData.required}
                  onChange={(e) => setFormData(prev => ({ ...prev, required: e.target.checked }))}
                />
              }
              label="Required Question"
            />
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          {question ? 'Update' : 'Add'} Question
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// Criteria Dialog Component
const CriteriaDialog: React.FC<{
  open: boolean;
  onClose: () => void;
  onSave: (data: Partial<EvaluationCriteria>) => void;
  criteria?: EvaluationCriteria | null;
}> = ({ open, onClose, onSave, criteria }) => {
  const [formData, setFormData] = useState({
    name: criteria?.name || '',
    description: criteria?.description || '',
    weight: criteria?.weight || 25,
  });

  const handleSave = () => {
    onSave(formData);
    setFormData({
      name: '',
      description: '',
      weight: 25,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {criteria ? 'Edit Evaluation Criteria' : 'Add Evaluation Criteria'}
      </DialogTitle>
      <DialogContent>
        <Box display="flex" flexWrap="wrap" gap={2} sx={{ mt: 1 }}>
          <Box >
            <TextField
              fullWidth
              label="Criteria Name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Technical Skills"
            />
          </Box>
          <Box >
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe what this criteria evaluates..."
            />
          </Box>
          <Box >
            <TextField
              fullWidth
              label="Weight (%)"
              type="number"
              value={formData.weight}
              onChange={(e) => setFormData(prev => ({ ...prev, weight: parseInt(e.target.value) }))}
              inputProps={{ min: 1, max: 100 }}
            />
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          {criteria ? 'Update' : 'Add'} Criteria
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateInterview;
