import { NextResponse } from 'next/server';
import { getD1 } from '@/db';
import {
  ApiAccessError,
  listAccessInvites,
  requireApiUser,
  writeAudit,
} from '@/lib/user-service';
import { validateInvitePayload } from '@/lib/invite-validation';
import { sha256Hex } from '@/lib/local-auth';
import { assertSameOrigin, jsonError } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await requireApiUser({ roles: ['admin', 'manager'] });
    return NextResponse.json({ invites: await listAccessInvites() });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const { user: actor } = await requireApiUser({ roles: ['admin', 'manager'] });
    const payload = validateInvitePayload(await request.json(), actor.role);
    const db = getD1();
    const codeHash = await sha256Hex(payload.code);
    const existing = await db
      .prepare('SELECT id FROM access_invites WHERE code_hash = ? AND deleted_at IS NULL')
      .bind(codeHash)
      .first<{ id: string }>();
    if (existing) throw new ApiAccessError(409, 'Já existe um convite com este código.');

    const id = crypto.randomUUID();
    const now = Date.now();
    await db
      .prepare(
        `INSERT INTO access_invites (
          id, code, code_hash, code_hint, email, role, professional_type, license_type,
          max_uses, used_count, expires_at, status, notes,
          created_by, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 'active', ?, ?, ?, ?)`,
      )
      .bind(
        id,
        `masked:${id}`,
        codeHash,
        `${payload.code.slice(0, 3)}•••${payload.code.slice(-2)}`,
        payload.email || null,
        payload.role,
        payload.professionalType,
        payload.licenseType,
        payload.maxUses,
        payload.expiresAt,
        payload.notes,
        actor.id,
        now,
        now,
      )
      .run();
    await writeAudit(actor.id, null, 'invite.created', { inviteId: id, role: payload.role });
    // The plain code is returned exactly once, at creation; only its hash is stored.
    return NextResponse.json(
      { invites: await listAccessInvites(), createdCode: payload.code },
      { status: 201 },
    );
  } catch (error) {
    return jsonError(error);
  }
}
