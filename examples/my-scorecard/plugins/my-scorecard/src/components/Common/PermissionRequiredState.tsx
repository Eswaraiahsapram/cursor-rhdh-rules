import React from 'react';
import { EmptyState } from '@backstage/core-components';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslation } from '../../hooks/useTranslation';

export const PermissionRequiredState = () => {
  const { t } = useTranslation();
  return (
    <EmptyState
      title={t('permission.title')}
      description={
        <Typography variant="subtitle1" component="span">
          {t('permission.description')}
        </Typography>
      }
      missing="content"
      action={
        <Button
          variant="outlined"
          color="primary"
          target="_blank"
          href="https://docs.redhat.com/en/documentation/red_hat_developer_hub"
        >
          {t('common.readMore')} &nbsp; <OpenInNewIcon />
        </Button>
      }
    />
  );
};
