import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Content, Page, Header } from '@backstage/core-components';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Link } from '@backstage/core-components';
import { useTranslation } from '../../hooks/useTranslation';
import { useCreateScorecard } from '../../hooks/useScorecards';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

const CreateForm = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const createMutation = useCreateScorecard();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Components');
  const [thresholds, setThresholds] = useState('');
  const [plugin, setPlugin] = useState('');

  const handleSubmit = () => {
    createMutation.mutate(
      { name, description, location, thresholds, plugin },
      { onSuccess: () => navigate('/my-scorecard') },
    );
  };

  return (
    <>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link to="/my-scorecard">{t('page.title')}</Link>
        <Typography color="text.primary">{t('create.title')}</Typography>
      </Breadcrumbs>

      <Card
        elevation={0}
        sx={{
          maxWidth: 600,
          border: theme => `1px solid ${theme.palette.grey[300]}`,
        }}
      >
        <CardContent>
          <Box
            sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
          >
            <TextField
              label={t('create.name')}
              placeholder={t('create.namePlaceholder')}
              value={name}
              onChange={e => setName(e.target.value)}
              required
              fullWidth
              variant="outlined"
              size="small"
            />
            <TextField
              label={t('create.description')}
              placeholder={t('create.descriptionPlaceholder')}
              value={description}
              onChange={e => setDescription(e.target.value)}
              fullWidth
              variant="outlined"
              size="small"
              multiline
              minRows={3}
            />
            <TextField
              label={t('create.location')}
              value={location}
              onChange={e => setLocation(e.target.value)}
              fullWidth
              variant="outlined"
              size="small"
            />
            <TextField
              label={t('create.thresholds')}
              placeholder={t('create.thresholdsPlaceholder')}
              value={thresholds}
              onChange={e => setThresholds(e.target.value)}
              fullWidth
              variant="outlined"
              size="small"
            />
            <TextField
              label={t('create.plugin')}
              placeholder={t('create.pluginPlaceholder')}
              value={plugin}
              onChange={e => setPlugin(e.target.value)}
              fullWidth
              variant="outlined"
              size="small"
            />
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={() => navigate('/my-scorecard')}
              >
                {t('create.cancel')}
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
                disabled={!name || createMutation.isPending}
              >
                {t('create.submit')}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </>
  );
};

export const CreateScorecardPage = () => {
  const { t } = useTranslation();

  return (
    <Page themeId="home">
      <Header title={t('create.title')} type="Home" typeLink="/" />
      <Divider />
      <Content>
        <QueryClientProvider client={queryClient}>
          <CreateForm />
        </QueryClientProvider>
      </Content>
    </Page>
  );
};
