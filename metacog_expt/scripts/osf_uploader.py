#!/usr/bin/env python3
"""Upload JSONL files from data/ to an OSF node using a personal access token.

Usage:
  OSF_TOKEN=... OSF_NODE=abcd12 python3 scripts/osf_uploader.py

The script looks for files in `data/` (except the `uploaded/` subfolder),
uploads each to the OSF node's osfstorage root folder, and moves uploaded
files to `data/uploaded/`.
"""
import os
import sys
import glob
import shutil
import argparse
from urllib.parse import urlencode
import requests


def get_auth_token():
    token = os.environ.get('OSF_TOKEN')
    if not token:
        print('Error: set OSF_TOKEN environment variable with a personal access token', file=sys.stderr)
        sys.exit(2)
    return token


def get_node_id(args):
    node = args.node or os.environ.get('OSF_NODE')
    if not node:
        print('Error: provide node id with --node or OSF_NODE env var', file=sys.stderr)
        sys.exit(2)
    return node


def ensure_dirs(data_dir, uploaded_dir):
    os.makedirs(data_dir, exist_ok=True)
    os.makedirs(uploaded_dir, exist_ok=True)


def upload_file_to_osf(file_path, node_id, token):
    filename = os.path.basename(file_path)
    headers = {'Authorization': f'Bearer {token}'}
    # Get osfstorage folder info
    api_root = 'https://api.osf.io/v2'
    folder_url = f'{api_root}/nodes/{node_id}/files/osfstorage/'
    r = requests.get(folder_url, headers=headers)
    if r.status_code != 200:
        return False, f'Failed to get folder info: {r.status_code} {r.text}'
    data = r.json().get('data')
    if not data or not data[0].get('links') or not data[0]['links'].get('upload'):
        return False, 'Upload link not found in node files response'
    upload_link = data[0]['links']['upload']
    qs = urlencode({'kind': 'file', 'name': filename})
    upload_url = upload_link + ('?' if '?' not in upload_link else '&') + qs

    with open(file_path, 'rb') as fh:
        put_headers = {'Authorization': f'Bearer {token}', 'Content-Type': 'application/octet-stream'}
        r2 = requests.put(upload_url, headers=put_headers, data=fh)

    if r2.status_code in (200, 201):
        return True, r2.json()
    else:
        return False, f'{r2.status_code} {r2.text}'


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--node', help='OSF node id (overrides OSF_NODE env var)')
    p.add_argument('--data-dir', default=os.path.join(os.path.dirname(__file__), '..', 'data'), help='data directory')
    p.add_argument('--uploaded-dir', default=os.path.join(os.path.dirname(__file__), '..', 'data', 'uploaded'), help='uploaded directory')
    p.add_argument('--dry-run', action='store_true')
    args = p.parse_args()

    token = get_auth_token()
    node_id = get_node_id(args)

    data_dir = os.path.abspath(args.data_dir)
    uploaded_dir = os.path.abspath(args.uploaded_dir)
    ensure_dirs(data_dir, uploaded_dir)

    pattern = os.path.join(data_dir, '*.jsonl')
    files = sorted([f for f in glob.glob(pattern) if os.path.isfile(f)])
    if not files:
        print('No JSONL files found in', data_dir)
        return

    for fpath in files:
        fname = os.path.basename(fpath)
        if os.path.commonpath([fpath, uploaded_dir]) == uploaded_dir:
            continue
        print('Uploading', fname)
        if args.dry_run:
            print('Dry run: would upload', fname)
            continue
        ok, result = upload_file_to_osf(fpath, node_id, token)
        if ok:
            print('Uploaded', fname)
            dest = os.path.join(uploaded_dir, fname)
            shutil.move(fpath, dest)
        else:
            print('Failed to upload', fname, '->', result, file=sys.stderr)


if __name__ == '__main__':
    main()
