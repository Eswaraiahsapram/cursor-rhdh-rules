import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Content,
  Page,
  Header,
  ResponseErrorPanel,
  EmptyState,
  Link,
  Progress,
} from '@backstage/core-components';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import IconButton from '@mui/material/IconButton';
import Switch from '@mui/material/Switch';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from '../../hooks/useTranslation';
import { useMyScorecardReadPermission } from '../../hooks/useMyScorecardPermission';
import {
  useScorecards,
  useUpdateScorecard,
  useDeleteScorecard,
} from '../../hooks/useScorecards';
import { PermissionRequiredState } from '../Common/PermissionRequiredState';
import type { Scorecard } from '@red-hat-developer-hub/backstage-plugin-my-scorecard-common';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

type SortDirection = 'asc' | 'desc';

const ScorecardTable = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading, error } = useScorecards();
  const updateMutation = useUpdateScorecard();
  const deleteMutation = useDeleteScorecard();

  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Scorecard | null>(null);

  const handleSort = () => {
    setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
  };

  const handleToggle = (scorecard: Scorecard) => {
    updateMutation.mutate({
      id: scorecard.id,
      data: { enabled: !scorecard.enabled },
    });
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deleteMutation.mutate(deleteTarget.id, {
        onSuccess: () => setDeleteTarget(null),
      });
    }
  };

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight={200}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    if (error.message?.includes('NotAllowedError')) {
      return <PermissionRequiredState />;
    }
    return <ResponseErrorPanel error={error} />;
  }

  const items = data?.items ?? [];
  const filtered = items.filter(
    item =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()),
  );
  const sorted = [...filtered].sort((a, b) => {
    const cmp = a.name.localeCompare(b.name);
    return sortDirection === 'asc' ? cmp : -cmp;
  });

  return (
    <>
      {/* Create button — positioned above the card, right-aligned */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate('/my-scorecard/create')}
          sx={{
            textTransform: 'none',
            borderRadius: '20px',
            px: 3,
            fontWeight: 'bold',
          }}
        >
          {t('table.create')}
        </Button>
      </Box>

      {/* Card wrapping the table */}
      <Box
        sx={{
          border: theme => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: '16px',
          overflow: 'hidden',
          bgcolor: 'background.paper',
        }}
      >
        {/* Card inner content with padding */}
        <Box sx={{ p: 3 }}>
          {/* "All cards (N)" title + Search row */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 'bold', fontSize: '16px' }}
            >
              {t('table.allCards', { count: String(items.length) })}
            </Typography>
            <TextField
              placeholder={t('table.searchPlaceholder')}
              size="small"
              value={search}
              onChange={e => setSearch(e.target.value)}
              variant="standard"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: search ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearch('')}>
                      <CloseIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </InputAdornment>
                ) : (
                  <InputAdornment position="end">
                    <CloseIcon
                      sx={{ fontSize: 16, color: 'text.disabled' }}
                    />
                  </InputAdornment>
                ),
                disableUnderline: true,
              }}
              sx={{ minWidth: 140 }}
            />
          </Box>

          {sorted.length === 0 ? (
            <EmptyState
              title={t('table.noData')}
              description={t('table.noDataDescription')}
              missing="content"
            />
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={{
                        borderBottom: theme =>
                          `1px solid ${theme.palette.grey[300]}`,
                        bgcolor: 'rgba(255,255,255,0.8)',
                        py: 1.5,
                      }}
                    >
                      <TableSortLabel
                        active
                        direction={sortDirection}
                        onClick={handleSort}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 'bold',
                            fontSize: '14px',
                            color: 'text.primary',
                          }}
                        >
                          {t('table.name')}
                        </Typography>
                      </TableSortLabel>
                    </TableCell>
                    {[
                      t('table.description'),
                      t('table.location'),
                      t('table.thresholds'),
                      t('table.plugins'),
                      t('table.actions'),
                    ].map(label => (
                      <TableCell
                        key={label}
                        sx={{
                          borderBottom: theme =>
                            `1px solid ${theme.palette.grey[300]}`,
                          bgcolor: 'rgba(255,255,255,0.8)',
                          py: 1.5,
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 'bold',
                            fontSize: '14px',
                            color: '#6a6e73',
                          }}
                        >
                          {label}
                        </Typography>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sorted.map(scorecard => (
                    <TableRow key={scorecard.id}>
                      <TableCell
                        sx={{
                          borderBottom: theme =>
                            `1px solid ${theme.palette.grey[300]}`,
                          py: 2,
                        }}
                      >
                        <Link
                          to={`/my-scorecard/${scorecard.id}`}
                          style={{ fontSize: '14px' }}
                        >
                          {scorecard.name}
                        </Link>
                      </TableCell>
                      <TableCell
                        sx={{
                          borderBottom: theme =>
                            `1px solid ${theme.palette.grey[300]}`,
                          py: 2,
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{ fontSize: '14px', color: '#151515' }}
                        >
                          {scorecard.description}
                        </Typography>
                      </TableCell>
                      <TableCell
                        sx={{
                          borderBottom: theme =>
                            `1px solid ${theme.palette.grey[300]}`,
                          py: 2,
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{ fontSize: '14px', color: '#151515' }}
                        >
                          {scorecard.location}
                        </Typography>
                      </TableCell>
                      <TableCell
                        sx={{
                          borderBottom: theme =>
                            `1px solid ${theme.palette.grey[300]}`,
                          py: 2,
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{ fontSize: '14px', color: '#151515' }}
                        >
                          {scorecard.thresholds}
                        </Typography>
                      </TableCell>
                      <TableCell
                        sx={{
                          borderBottom: theme =>
                            `1px solid ${theme.palette.grey[300]}`,
                          py: 2,
                        }}
                      >
                        <Link to="#" style={{ fontSize: '14px' }}>
                          {scorecard.plugin}
                        </Link>
                      </TableCell>
                      <TableCell
                        sx={{
                          borderBottom: theme =>
                            `1px solid ${theme.palette.grey[300]}`,
                          py: 2,
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                          }}
                        >
                          <IconButton size="small" sx={{ color: '#151515' }}>
                            <EditIcon sx={{ fontSize: 20 }} />
                          </IconButton>
                          <IconButton
                            size="small"
                            sx={{ color: '#151515' }}
                            onClick={() => setDeleteTarget(scorecard)}
                          >
                            <DeleteIcon sx={{ fontSize: 20 }} />
                          </IconButton>
                          <Switch
                            checked={scorecard.enabled}
                            onChange={() => handleToggle(scorecard)}
                            size="small"
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': {
                                color: '#004d99',
                              },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track':
                                {
                                  backgroundColor: '#004d99',
                                },
                            }}
                          />
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Box>

      {/* Delete confirmation dialog */}
      <Dialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{t('dialog.confirmDelete')}</DialogTitle>
        <DialogContent>
          <Typography>
            {t('dialog.confirmDeleteBody', {
              name: deleteTarget?.name ?? '',
            })}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>
            {t('common.cancel')}
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
          >
            {t('common.delete')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export const MyScorecardPage = () => {
  const { t } = useTranslation();
  const { loading: permLoading, allowed } = useMyScorecardReadPermission();

  if (permLoading) {
    return <Progress />;
  }

  return (
    <Page themeId="home">
      <Header title={t('page.title')} />
      <Divider />
      <Content>
        {!allowed ? (
          <PermissionRequiredState />
        ) : (
          <QueryClientProvider client={queryClient}>
            <ScorecardTable />
          </QueryClientProvider>
        )}
      </Content>
    </Page>
  );
};
