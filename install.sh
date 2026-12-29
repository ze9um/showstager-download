#!/bin/bash
# Show Stager 설치 / Install Show Stager (macOS 15+, Apple silicon)
#   curl -fsSL https://ze9um.github.io/showstager-download/install.sh | bash
# 릴리즈의 서명과 파일을 확인한 뒤 응용 프로그램 폴더에 넣고 엽니다. 공연 자료는 건드리지 않습니다.
# Checks the release signature and the file, then puts the app in Applications and opens it. Your shows are left alone.
set -euo pipefail

main() {
  local from=https://github.com/ze9um/showstager-download/releases/latest/download
  local to=${SHOWSTAGER_TO:-/Applications}
  local app="$to/Show Stager.app"
  case "$(defaults read -g AppleLocale 2>/dev/null || true)" in ko*) KO=1 ;; *) KO= ;; esac

  [ "$(uname -s)" = Darwin ] && [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ] ||
    die "Apple 실리콘(M1 이후) 맥에서만 쓸 수 있습니다." "Show Stager needs a Mac with Apple silicon."
  [ "$(sw_vers -productVersion | cut -d. -f1)" -ge 15 ] ||
    die "macOS 15 이상이 필요합니다. 지금은 $(sw_vers -productVersion)입니다." "Show Stager needs macOS 15 or later. This Mac has $(sw_vers -productVersion)."
  if pgrep -f "$app/Contents/MacOS/" >/dev/null; then
    die "Show Stager가 켜져 있습니다. 끄고 다시 실행해 주세요." "Show Stager is running. Quit it and try again."
  fi
  [ -w "$to" ] ||
    die "$to 폴더에 넣을 권한이 없습니다. 관리자 계정에서 실행해 주세요." "No permission to write to $to. Run this from an administrator account."

  TMP=$(mktemp -d)
  trap 'rm -rf "$TMP"' EXIT
  cat >"$TMP/key.pem" <<'KEY'
-----BEGIN PUBLIC KEY-----
MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAETrHr67bufIQFYCwePTrsU+7nQfw7
Hdf4TfthbKeIJvFZZ54hWC1ObF4SgrlZceVJqhIVjul6Vkl/DK9XZpnaJg==
-----END PUBLIC KEY-----
KEY

  say "내려받는 중" "Downloading"
  curl -fsSL "$from/showstager.json" -o "$TMP/list.json"
  curl -fsSL "$from/showstager.json.sig" -o "$TMP/list.sig"
  /usr/bin/openssl dgst -sha256 -verify "$TMP/key.pem" -signature "$TMP/list.sig" "$TMP/list.json" >/dev/null 2>&1 ||
    die "서명이 맞지 않아 설치하지 않았습니다." "The signature does not match. Nothing was installed."
  local name sum
  name=$(/usr/bin/plutil -extract files.mac-arm64.name raw -o - "$TMP/list.json")
  sum=$(/usr/bin/plutil -extract files.mac-arm64.sha256 raw -o - "$TMP/list.json")
  curl -fL --progress-bar "$from/$name" -o "$TMP/app.zip"
  [ "$(/usr/bin/shasum -a 256 "$TMP/app.zip" | cut -d' ' -f1)" = "$sum" ] ||
    die "받은 파일이 온전하지 않아 설치하지 않았습니다." "The downloaded file is damaged. Nothing was installed."

  say "설치하는 중" "Installing"
  /usr/bin/ditto -x -k "$TMP/app.zip" "$TMP/new"
  /usr/bin/codesign --verify --deep "$TMP/new/Show Stager.app" ||
    die "앱이 온전하지 않아 설치하지 않았습니다." "The app is damaged. Nothing was installed."
  # 이전 버전은 새 버전이 자리에 들어간 뒤에 지운다
  if [ -e "$app" ]; then mv "$app" "$TMP/old.app"; fi
  if ! /usr/bin/ditto "$TMP/new/Show Stager.app" "$app"; then
    rm -rf "$app"
    if [ -e "$TMP/old.app" ]; then mv "$TMP/old.app" "$app"; fi
    die "설치하지 못했습니다." "Couldn't install the app."
  fi
  say "설치했습니다: $app" "Installed: $app"
  [ -n "${SHOWSTAGER_TO:-}" ] || /usr/bin/open "$app"
}
say() { if [ -n "$KO" ]; then echo "$1"; else echo "$2"; fi; }
die() { say "$1" "$2" >&2; exit 1; }
main
