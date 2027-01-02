# Setting up the CMS (Sanity)

This is done once and takes about half an hour. Afterwards all editing happens in the dashboard at `/studio`. See [editing content](06-editing-content.md).

Until it is done, the site works and shows the content stored in `src/content`.

## 1. Create the project

1. Go to [sanity.io/manage](https://www.sanity.io/manage) and sign up. Use an account that belongs to the spa, not to one employee.
2. Create a new project called **Lalla Zina**, with a dataset called **production**.
3. Note the **Project ID** shown at the top. It is not secret.

**Which plan?** Check [the current plans](https://www.sanity.io/pricing). Two differences matter here:

| | Free | Growth |
|---|---|---|
| Who can edit | every editor is a full **Administrator**, or can only look (Viewer) | adds the **Editor** role: changes content, not the project |
| Dataset | public | public or private. **Keep it public:** the site reads published content without a password |

A public dataset means that *published* content can be read by anyone, which is already true of a website. Drafts stay hidden, and nobody can change anything without logging in. Free is enough while one or two trusted people edit.

## 2. Create the read token

In the project: **API > Tokens > Add API token**. Name it `Website preview` and choose the role **Viewer**. Copy the token straight away, because Sanity shows it once.

It is used only for previews of drafts. If it is wrong or deleted, the site keeps working and only the preview stops.

This is a password. Put it only in the settings of the host or in `.env.local`. Never in an email, a chat or the code.

## 3. Allow the website to open the dashboard

**API > CORS origins > Add CORS origin**. Add each address below and tick **Allow credentials** for each:

- `http://localhost:3000`
- the temporary address of the host, such as `https://lallazinaspa.netlify.app`
- `https://lallazinaspa.ae`

## 4. Bring in the existing content

This copies all 73 entries (treatments, packages, articles, pages, settings) and their photographs into Sanity. It needs a computer with the project on it ([how to run it](../README.md#run-it-on-a-computer)) and `NEXT_PUBLIC_SANITY_PROJECT_ID` filled in in `.env.local`.

```bash
npx sanity login
```

```bash
npm run cms:import
```

It is safe to run again: entries that already exist are skipped, so edits are never overwritten.

**Import before you add the Project ID to the host.** With the ID set and no content in Sanity, the site cannot be built.

Four packages arrive as unpublished drafts (Lalla Baya, Salma, Mariam, Mammouna) because the old site contradicts itself about them. Publish them once the prices are confirmed, or delete them.

## 5. Update the site when someone publishes

**API > Webhooks > Create webhook**:

| Field | Value |
|---|---|
| Name | Update the website |
| URL | `https://lallazinaspa.ae/api/revalidate/` **with the slash at the end**. Before launch, use the temporary address |
| Dataset | production |
| Trigger on | Create, Update, Delete |
| Filter, Projection | leave empty |
| HTTP method | POST |
| Secret | a long random text. The same text goes into `SANITY_REVALIDATE_SECRET` |

Leave "Trigger webhook when drafts are modified" off.

Without the webhook the site still updates, but only within an hour or so.

## 6. Add the values to the host

See [deployment](05-deployment.md#the-settings). Then deploy again.

## 7. Check it

1. Open `/studio` in a private window. It must ask for a login.
2. Change a price, press **Publish**, and reload the page on the site. The new price is there.
3. Open **Live preview**. Change a text without publishing. You see it there, and a private window on the site does not.

## Inviting people

**Members > Invite** on [sanity.io/manage](https://www.sanity.io/manage). Everyone gets their own login. Ask them to turn on two-step verification on the account they log in with. Remove people on the day they leave.

## How access is protected

- `/studio` is only an empty shell until someone logs in at Sanity. The site has no passwords of its own.
- The browser receives the project ID and dataset name, which are public by design. The three secrets stay on the server.
- Preview links work only with a one-time code that Sanity gives to logged-in editors.
- Webhook calls without a valid signature are refused.
