import UsersManager from './users-manager';
import { listUsers, requirePageUser, safeUserForViewer } from '@/lib/user-service';

export const dynamic = 'force-dynamic';

export default async function UsersManagementPage() {
  const { user } = await requirePageUser('/painel/usuarios', { roles: ['admin', 'manager'] });
  let users = [user];
  try { users = await listUsers(); } catch (error) { console.warn('Usuários indisponíveis para leitura:', error); }
  return (
    <UsersManager
      initialUsers={users.map((entry) => safeUserForViewer(entry, user))}
      actorId={user.id}
      actorRole={user.role as 'admin' | 'manager'}
    />
  );
}
