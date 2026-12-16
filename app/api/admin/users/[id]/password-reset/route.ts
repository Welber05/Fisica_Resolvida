import { NextResponse } from 'next/server';
import { createAdminPasswordResetLink } from '@/lib/password-auth';
import {
  ApiAccessError,
  canManageTarget,
  getUserById,
  requireApiUser,
  writeAudit,
} from '@/lib/user-service';
import { assertSameOrigin, jsonError } from '@/lib/validation';

export const dynamic = 'force-dynamic';

/**
 * Generates a single-use link (1 hour) for the account holder to set or
 * reset their password. The plain link is returned once to the operator,
 * who shares it through a trusted channel; only its hash is stored.
 */
export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    assertSameOrigin(request);
    const { user: actor } = await requireApiUser({ roles: ['admin', 'manager'] });
    const { id } = await context.params;
    const target = await getUserById(id);
    if (!target || target.accountType === 'system') {
      throw new ApiAccessError(404, 'Usuário não encontrado.');
    }
    if (actor.id !== target.id && !canManageTarget(actor, target)) {
      throw new ApiAccessError(403, 'Ação não autorizada para este cadastro.');
    }
    const { path, expiresAt } = await createAdminPasswordResetLink(target.id);
    await writeAudit(actor.id, target.id, 'auth.password_reset_link_created');
    return NextResponse.json({ path, expiresAt });
  } catch (error) {
    return jsonError(error);
  }
}
