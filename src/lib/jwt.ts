import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  nameid?: string;
  sub?: string;
  id?: string;
  email?: string;
  name?: string;
  role?: string;
  papel?: string;
  company?: string;
  tenant_key?: string;
  [key: string]: any;
}

export interface DecodedJwt {
  id: string;
  email: string;
  displayName: string;
  role: string;
  company?: string;
  tenant_key: string;
  raw: JwtPayload;
}

export function decodeJwt(token: string): DecodedJwt {
  if (!token || typeof token !== 'string') {
    throw new Error('Token JWT inválido ou ausente');
  }

  const payload = jwtDecode<JwtPayload>(token);

  return {
    id: payload.nameid ?? payload.sub ?? payload.id ?? '',
    email: payload.email ?? '',
    displayName: payload.name ?? '',
    role: payload.role ?? payload.papel ?? 'USER',
    company: payload.company,
    tenant_key: payload.tenant_key ?? '',
    raw: payload,
  };
}
