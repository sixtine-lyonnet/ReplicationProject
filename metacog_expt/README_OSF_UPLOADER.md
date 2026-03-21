OSF uploader
=================

This project includes a small server-side uploader script to send saved JSONL
experiment files (in `data/`) to an OSF project/node using a personal access
token.

Quick start
-----------

1. Install dependencies (recommended inside a virtualenv):

```bash
python3 -m pip install -r requirements.txt
```

2. Export your OSF token and node id:

```bash
export OSF_TOKEN="<your_personal_access_token>"
export OSF_NODE="abcd1"
```

3. Run the uploader:

```bash
python3 scripts/osf_uploader.py
```

Options:
- `--node NODE` : override `OSF_NODE` env var
- `--dry-run` : don't actually upload, just list files

Behavior
- The script uploads each `*.jsonl` file in `data/` to the root `osfstorage`
  folder of the node, then moves the file to `data/uploaded/` on success.

Notes
- Keep your `OSF_TOKEN` secret. Do not paste it into public places.
- If your node is private, ensure the token has write permission to the node.
- The script uses the OSF v2 API to fetch the folder upload link, then PUTs the
  raw file data to the WaterButler upload URL.
