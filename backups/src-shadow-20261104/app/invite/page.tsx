import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function InvitePage({ searchParams }: { searchParams: { token?: string } }) {
  const token = searchParams.token
  if (!token) return <div>No token</div>

  const invite = await prisma.invites.findUnique({
    where: { token },
    include: { institution: true }
  })

  if (!invite) return <div>Invalid invite</div>
  if (invite.accepted) return <div>Already accepted</div>
  if (invite.expiresAt < new Date()) return <div>Expired</div>

  return (
    <div style={{ padding: 40 }}>
      <h1>Invite to {invite.institution.name}</h1>
      <p>Email: {invite.email}</p>
      <p>Role: {invite.authorityLevel}</p>
      <form action={`/api/invites/accept`} method="POST">
        <input type="hidden" name="token" value={token} />
        <button type="submit">Accept Invite & Join</button>
      </form>
    </div>
  )
}
