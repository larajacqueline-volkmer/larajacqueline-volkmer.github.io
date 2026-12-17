"""Report Git-blob drift between the canonical studio and nine exported apps."""
import argparse
import json
import os
import subprocess
import sys
import urllib.request

OWNER = "larajacqueline-volkmer"
APPS = {
    "pianoflow-ai": "pianoflow",
    "chess-strategic-by-ljv": "chess-strategic",
    "portal-run-by-ljv": "portal-run",
    "mindmap-studio": "mindmap",
    "vicara": "vocara",
    "studytown-3d": "studytown3d",
    "flow-focus-timer": "focus-timer",
    "vocabit": "vocabit",
    "block-adventure": "block-adventure",
}

def local_blobs(directory):
    prefix = f"studio-apps/{directory}/"
    raw = subprocess.check_output(["git", "ls-tree", "-r", "-z", "HEAD", "--", prefix])
    result = {}
    for entry in raw.split(b"\0"):
        if not entry:
            continue
        meta, path = entry.split(b"\t", 1)
        _, kind, sha = meta.decode().split()
        if kind == "blob":
            result[path.decode("utf-8").removeprefix(prefix)] = sha
    if not result:
        raise RuntimeError(f"No studio files found for {directory}")
    return result

def remote_blobs(repo):
    url = f"https://api.github.com/repos/{OWNER}/{repo}/git/trees/main?recursive=1"
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "ljv-repository-drift"}
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=30) as response:
        payload = json.load(response)
    if payload.get("truncated") or not payload.get("tree"):
        raise RuntimeError(f"Incomplete tree for {repo}")
    return {f["path"]: f["sha"] for f in payload["tree"] if f["type"] == "blob"}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--strict", action="store_true", help="Exit nonzero when drift is found.")
    args = parser.parse_args()
    lines = ["# App Studio repository drift", "", "Memoria is intentionally excluded: it is a separate version.", ""]
    drift = False
    errors = False
    for repo, directory in APPS.items():
        try:
            local, remote = local_blobs(directory), remote_blobs(repo)
            changed = sorted(p for p in local.keys() & remote.keys() if local[p] != remote[p])
            extra = sorted(remote.keys() - local.keys())
            # Block Adventure's studio-only preview is an intentional publication artifact.
            ignored = {"preview.webp"} if repo == "block-adventure" else set()
            missing = sorted((local.keys() - remote.keys()) - ignored)
            identical = sum(local.get(p) == sha for p, sha in remote.items())
            drift |= bool(changed or extra or missing)
            lines.append(f"- **{repo}**: {identical}/{len(remote)} matching; changed={changed}; extra={extra}; missing={missing}")
        except Exception as exc:
            errors = True
            lines.append(f"- **{repo}**: NOT VERIFIED ({type(exc).__name__})")
    report = "\n".join(lines) + "\n"
    print(report)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as file:
            file.write(report)
    return 1 if errors or (args.strict and drift) else 0

if __name__ == "__main__":
    sys.exit(main())
