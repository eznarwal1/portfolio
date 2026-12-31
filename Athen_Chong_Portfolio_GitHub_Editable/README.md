# Athen Chong — Engineering Portfolio

This is a three-page GitHub Pages portfolio. It uses Jekyll, which GitHub Pages builds automatically. You do not need to install anything or run a build to publish it.

## Publish the site (one-time setup)

1. Open [the portfolio repository](https://github.com/eznarwal1/portfolio).
2. Extract the downloaded ZIP on your computer.
3. In your repository, click **Add file → Upload files**. If the repository is empty, click the link to upload an existing file. Drag the contents of the extracted folder (all files and folders), not the ZIP or the outer folder, into the upload area.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/ (root)**, and click **Save**.
6. Wait for the deployment, then open https://eznarwal1.github.io/portfolio/.

Do not add a `.nojekyll` file: GitHub needs its Jekyll builder to generate the website from the editable Markdown content.

## Edit text in GitHub

Open a file from the table below, click the pencil icon, make your change, and click **Commit changes**. The website will rebuild automatically.

| What you want to change | File or folder |
| --- | --- |
| Main introduction | `index.md` |
| Main statement, education, skills, and highlights | `_data/about.yml` |
| Contact buttons | `_data/profile.yml` |
| Experience page intro | `experience.md` |
| A specific experience | `_experience/` |
| Project page intro | `projects.md` |
| A specific project | `_projects/` |

Markdown is plain text with simple formatting: use `###` for a small heading, `-` for a bullet, and a blank line to separate paragraphs.

At the top of each experience or project file, the lines between the `---` markers contain information such as the title, date, categories, and tags. You can change the words after each colon while keeping the field names and indentation. The text below the second `---` is the regular Markdown description.

## Add a new project

1. Open an existing project in `_projects/`.
2. Copy its contents into a new Markdown file in the same folder.
3. Change its title, unique `slug_id`, order number, summary, categories, tags, and description.
4. To hide a status or remove metrics, delete the relevant lines or set `in_progress: false`. If you want the metrics removed, remove the entire `metrics:` block.
5. Commit your changes.

Supported project categories: `mechanical`, `robotics`, `electromechanical`, `software`.

## Add images later

Upload an image to the `images/` folder, then add these lines between the `---` markers in the corresponding project's Markdown file:

```yaml
image: /images/motor-mount.webp
image_alt: Motor mount CAD model
```

Use the actual image filename and a brief, descriptive alt text. Images will be displayed automatically.

To provide a project repository link, add this line to its metadata:

```yaml
repository: https://github.com/eznarwal1/your-project
```

## Privacy and maintenance

- The footer uses one source file, `_data/profile.yml`, for every page. Review the contact details; remove the `phone` line or set it to an empty string if you do not want the phone number publicly available.
- For future design changes, keep this repository as the single source of truth. Avoid replacing content files if you have already edited them.
- Do not present the DAQ system as functionally tested until the acquisition and calibration testing are complete.
- The files in `_layouts/` and `assets/` control the design, while the Markdown and data files control the information.
