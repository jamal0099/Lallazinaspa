# Backups and recovery

There are three things to keep safe.

| What | Where it lives | How it is kept |
|---|---|---|
| Code and design | GitHub | every version, permanently |
| Content and photos | Sanity | history for a limited time, **plus the backup below** |
| Settings and secrets | the host (Netlify or Vercel) | by hand, in a password manager |

## Back up the content

Do this once a month, and before any large change. It needs a computer with the project on it.

```bash
npx sanity login
```

```bash
npm run cms:backup
```

This writes `backup.tar.gz`, with all texts, drafts and photos. Rename it with the date and keep it somewhere else, such as the spa's Google Drive. Keep the last twelve. The file contains unpublished drafts, so do not share it.

## Bring content back

**One entry was changed by mistake:** open it in the dashboard, click the time beside its status, choose an earlier version and restore it. No backup needed.

**One entry was deleted, or much is wrong:** restore from a backup. Try it on a copy first:

```bash
npx sanity datasets create restore-test
```

```bash
npx sanity datasets import backup.tar.gz --dataset restore-test
```

If that finishes without errors, restore the real content. **This overwrites every entry that is in the backup with its older version.** Entries made after the backup stay.

```bash
npx sanity datasets import backup.tar.gz --dataset production --replace
```

To bring back only what was deleted and leave everything else as it is, use `--missing` in place of `--replace`.

## Bring the site back

- **After a bad deployment:** in the list of deployments at the host, publish the last good one again.
- **If the host is lost:** create a new project from the GitHub repository and add the settings again. See [deployment](05-deployment.md).
- **If Sanity is unreachable:** the site keeps showing the pages it already has. Only editing stops.

## If a secret leaks

Replace it straight away. Deleting the message that contained it is not enough.

1. Sanity token: **API > Tokens**, delete it, create a new one.
2. Webhook secret: change it in the webhook and at the host.
3. Resend key: **API keys**, delete it, create a new one.
4. Put the new values in at the host and redeploy.

## Accounts

The domain, GitHub, hosting, Sanity, Resend and Google accounts should belong to the spa, with two-step verification and at least two people who can log in.

## The old WordPress site

Before launch, make one full backup of files and database and keep it for good. Some videos on the old site (lymphatic drainage, bridal hammam) were not moved to the new one.
