// Map WineJS app names to Simple Icons slugs. Missing => fallback icon.
export const APP_LOGO_SLUGS: Record<string, string> = {
  Forgejo: "forgejo",
  Nextcloud: "nextcloud",
  WordPress: "wordpress",
  n8n: "n8n",
  Paperless: "paperlessngx",
  "Uptime Kuma": "uptimekuma",
  Gitea: "gitea",
  Vaultwarden: "vaultwarden",
  Grafana: "grafana",
  Prometheus: "prometheus",
  "Home Assistant": "homeassistant",
  Jellyfin: "jellyfin",
  Plex: "plex",
  Portainer: "portainer",
  MinIO: "minio",
  Immich: "immich",
  "Notepad++": "notepadplusplus",
  "7-Zip": "7zip",
  "Blender-web": "blender",
  "Godot Editor": "godotengine",
  GIMP: "gimp",
  Inkscape: "inkscape",
  "OBS Studio": "obsstudio",
  Krita: "krita",
  "Firefox Sync": "firefoxbrowser",
  "code-server": "vscodium",
  Ganymede: "twitch",
  DumbDrop: "files",
  FileServer: "nginx",
  PufferPanel: "docker",
  Kavita: "bookstack",
  AudioBookshelf: "audible",
  "Sonic Vegas Pro": "sonicwall",
  "MilkShape 3D": "unity",
  "RyAudio Sample Librarian": "soundcloud",
};

export function logoUrl(name: string): string | null {
  const slug = APP_LOGO_SLUGS[name];
  if (!slug) return null;
  return `https://cdn.simpleicons.org/${slug}/ffffff`;
}
