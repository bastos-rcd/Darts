import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { Page } from '@/components/page';
import { TextField } from '@/components/text-field';
import { useLogin } from '@/features/admin/api';

export function LoginPage() {
  const [password, setPassword] = useState('');
  const login = useLogin();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    login.mutate(password);
  };

  return (
    <Page title="Administration">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <TextField
          label="Mot de passe"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {login.error && <Notice tone="error">{login.error.message}</Notice>}
        <Button type="submit" disabled={login.isPending}>
          Se connecter
        </Button>
      </form>
      <Link to="/" className="self-center p-3 text-brand-pastel underline">
        Retour à l'application
      </Link>
    </Page>
  );
}
