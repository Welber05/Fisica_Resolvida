import { normalizeInviteCode } from '@/lib/user-service';
import { ValidationError } from '@/lib/validation';
import type { AppRole, ProfessionalType } from '@/lib/user-types';

export function validateInvitePayload(
  value: unknown,
  actorRole: AppRole,
  options: { codeOptional?: boolean } = {},
) {
  const input = value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
  const rawCode = String(input.code ?? '').trim();
  // On edit, an empty code keeps the current one (only its hash is stored,
  // so the plain code cannot be shown or re-submitted).
  const code = rawCode
    ? normalizeInviteCode(rawCode)
    : options.codeOptional
      ? ''
      : generateInviteCode();
  if (code && (code.length < 10 || code.length > 40)) {
    throw new ValidationError('O código deve ter entre 10 e 40 caracteres.');
  }
  const email = String(input.email ?? '').trim().toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ValidationError('Informe um e-mail válido ou deixe em branco para código geral.');
  }
  const role = String(input.role || 'user') as AppRole;
  const allowedRoles: AppRole[] = actorRole === 'admin'
    ? ['user', 'professor', 'manager', 'admin']
    : ['user', 'professor'];
  if (!allowedRoles.includes(role)) throw new ValidationError('Papel não autorizado para este convite.');
  const professionalType = String(
    input.professionalType || (role === 'user' ? 'student' : 'teacher'),
  ) as ProfessionalType;
  if (!['student', 'teacher', 'education_professional'].includes(professionalType)) {
    throw new ValidationError('Classificação profissional inválida.');
  }
  const maxUses = Number(input.maxUses || 1);
  if (!Number.isInteger(maxUses) || maxUses < 1 || maxUses > 500) {
    throw new ValidationError('O limite de usos deve ficar entre 1 e 500.');
  }
  const expiresAtText = String(input.expiresAt || '').trim();
  const expiresAt = expiresAtText ? new Date(expiresAtText).getTime() : null;
  if (expiresAt !== null && (!Number.isFinite(expiresAt) || expiresAt <= Date.now())) {
    throw new ValidationError('A validade deve ser uma data futura.');
  }
  return {
    code,
    email,
    role,
    professionalType: role === 'user' ? 'student' : professionalType,
    licenseType: String(input.licenseType || 'gratuito').trim().slice(0, 60) || 'gratuito',
    maxUses,
    expiresAt,
    notes: String(input.notes || '').trim().slice(0, 300),
  };
}

function generateInviteCode() {
  return 'FR-' + crypto.randomUUID().replace(/-/g, '').slice(0, 16).toUpperCase();
}
