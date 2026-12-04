#!/usr/bin/env bash
# apt.sh — Add the Omakasui APT repositories: packages.omakasui.org (apps) and
# core.omakasui.org (Omakasui's own packages). Each keyring package installs its
# signing key and its .sources file; this script then picks the channel's suite.
# Usage: curl -fsSL https://omakasui.org/apt.sh | bash [-s -- --dev]

set -euo pipefail

PACKAGES_URL="https://packages.omakasui.org"
CORE_URL="https://core.omakasui.org"
SOURCES_DIR="/etc/apt/sources.list.d"

die() { echo "ERROR: $*" >&2; exit 1; }

main() {
  local channel="stable"
  while [[ $# -gt 0 ]]; do
    case "$1" in
      --dev) channel="dev"; shift ;;
      *) die "unknown argument: $1 (usage: apt.sh [--dev])" ;;
    esac
  done

  local sudo=""
  if [[ $EUID -ne 0 ]]; then
    command -v sudo >/dev/null || die "run as root or install sudo"
    sudo="sudo"
  fi

  local codename
  # shellcheck source=/dev/null
  # Ubuntu derivatives report their own VERSION_CODENAME and the Ubuntu base in UBUNTU_CODENAME.
  codename=$(. /etc/os-release && echo "${UBUNTU_CODENAME:-${VERSION_CODENAME:-}}")
  case "$codename" in
    noble|resolute|trixie) ;;
    *) die "unsupported release '${codename:-unknown}' (supported: Ubuntu 24.04, Ubuntu 26.04, Debian 13)" ;;
  esac

  local arch
  arch=$(dpkg --print-architecture)
  case "$arch" in
    amd64|arm64) ;;
    *) die "unsupported architecture '$arch' (supported: amd64, arm64)" ;;
  esac

  local suite="$codename"
  [[ "$channel" == "dev" ]] && suite="$codename-dev"

  echo "==> Installing the keyrings ($codename)"
  TMP_DIR=$(mktemp -d)
  trap 'rm -rf "$TMP_DIR"' EXIT
  curl -fsSL -o "$TMP_DIR/omakasui-archive-keyring.deb" "$PACKAGES_URL/omakasui-archive-keyring/$codename.deb"
  curl -fsSL -o "$TMP_DIR/omakasui-core-archive-keyring.deb" "$CORE_URL/omakasui-core-archive-keyring/$codename.deb"
  $sudo dpkg -i "$TMP_DIR/omakasui-archive-keyring.deb" "$TMP_DIR/omakasui-core-archive-keyring.deb"

  echo "==> Using suite $suite"
  local sources
  for sources in "$SOURCES_DIR/omakasui.sources" "$SOURCES_DIR/omakasui-core.sources"; do
    $sudo sed -i "s/^Suites: .*/Suites: $suite/" "$sources"
  done

  # One-line sources from an older manual setup would duplicate the entries above.
  $sudo rm -f "$SOURCES_DIR/omakasui.list" "$SOURCES_DIR/omakasui-core.list"

  echo "==> Updating package lists"
  $sudo apt-get update

  echo
  echo "Omakasui APT repositories ready ($suite)."
  echo "Install packages with: sudo apt install <package>"
  echo "Available packages: https://omakasui.org/apt"
}

main "$@"
