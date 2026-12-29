# Publishing and university redirect

The original repository is https://github.com/avilabeto50/personal-portfolio.
The current local website has been preserved on main with that repository's history.

## GitHub Pages

For the primary URL https://avilabeto50.github.io/, rename the existing repository
to `avilabeto50.github.io` in GitHub Settings, then update the local origin URL.
Alternatively, create that repository and push main there, retaining the original
repository as an archive. Do not publish the redesign branch yet.

In Settings > Pages, select GitHub Actions. The included workflow publishes only
main, even when manually triggered. It assembles only website files, excluding
local tooling, design instructions, and deployment documentation.

Wait for the Pages workflow to succeed and test the homepage, Projects, PDFs and
slides at the final URL before uploading the university redirect.

## UTRGV / FileZilla

Save a backup of the current university `index.html`. Upload the `index.html` in
this folder's `utrgv` subfolder as the university web root's `index.html`.
Do not upload this redirect as the GitHub homepage (that would create a loop).
It redirects the university homepage and preserves query strings and section
anchors when JavaScript is available. A meta refresh and normal link also work.

Leave existing university files in place: old publication and slide URLs will
continue working. This does not redirect individual university subpages or PDFs.
No DNS change is needed. University hosting access is needed for the upload;
the redirect has not been installed remotely by preparing this file.
