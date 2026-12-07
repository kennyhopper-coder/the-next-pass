"""Summarize opt-in public issue forms. Python 3, standard library only."""
import argparse
import json
import os
import re
import sys
from collections import Counter
from urllib.error import URLError
from urllib.request import Request, urlopen

REPOSITORY = "kennyhopper-coder/the-next-pass"
SIGNUP = "Count my signup / Cuenta mi inscripción"
FINISHED = "I finished the lessons and the final project / Terminé las lecciones y el proyecto final"
SHARED = "I shared my completed project with someone else / Compartí mi proyecto terminado con otra persona"
REGIONS = {
    "El Paso region / Región de El Paso",
    "Ciudad Juárez region / Región de Ciudad Juárez",
    "Other US–Mexico border region / Otra región fronteriza de México y EE. UU.",
    "Elsewhere in Mexico / Otra parte de México",
    "Elsewhere in the US / Otra parte de EE. UU.",
    "Elsewhere in the world / Otra parte del mundo",
}


def fetch_issues():
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "the-next-pass-report"}
    if os.environ.get("GH_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    page = 1
    while True:
        url = f"https://api.github.com/repos/{REPOSITORY}/issues?state=all&sort=created&direction=asc&per_page=100&page={page}"
        with urlopen(Request(url, headers=headers), timeout=30) as response:
            batch = json.load(response)
        yield from batch
        if len(batch) < 100:
            break
        page += 1


def checked(body, label):
    return re.search(r"(?mi)^- \[x\] " + re.escape(label) + r"[ \t]*$", body) is not None


def region_from(body):
    field = re.search(r"(?m)^### Region / Región\s*\n([^\n#]+)", body)
    value = field.group(1).strip() if field else ""
    return value if value in REGIONS else "Unspecified / Sin especificar"


def summarize(issues):
    signups = {}
    completions = {}
    for issue in sorted(issues, key=lambda row: (row.get("updated_at", ""), row["number"])):
        author = issue.get("user") or {}
        if author.get("type") != "User" or not author.get("id") or "pull_request" in issue:
            continue
        user = author["id"]
        body = (issue.get("body") or "").replace("\r\n", "\n")
        title = issue["title"]
        if title.startswith("[Signup]") and "### Signup / Inscripción" in body:
            if checked(body, SIGNUP):
                signups[user] = region_from(body)
            else:
                signups.pop(user, None)
        if title.startswith("[Completion]") and "### Completion / Finalización" in body:
            if checked(body, FINISHED):
                completions[user] = checked(body, SHARED)
            else:
                completions.pop(user, None)
    return {
        "signups": len(signups),
        "completions": len(completions),
        "learners_who_shared_a_project": sum(completions.values()),
        "signup_regions": dict(sorted(Counter(signups.values()).items())),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--issues", help="Read an exported JSON array of issues instead of calling GitHub.")
    args = parser.parse_args()
    try:
        if args.issues:
            with open(args.issues, encoding="utf-8") as stream:
                issues = json.load(stream)
        else:
            issues = fetch_issues()
        print(json.dumps(summarize(issues), ensure_ascii=False, indent=2))
    except (OSError, URLError, ValueError, KeyError) as error:
        sys.exit(f"Could not generate the participation report: {error}")
