import React from 'react';
import { SignInPage } from '@backstage/core-components';
import type { ComponentProps } from 'react';

type SignInPageProps = ComponentProps<typeof SignInPage>;

export const SignInPageComponent = (props: SignInPageProps) => (
  <SignInPage {...props} auto providers={['guest']} />
);
