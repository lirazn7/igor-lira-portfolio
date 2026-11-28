export const projectCovers: Record<string, string> = {
  "app-aprende-junto": "/projects/aprende-junto.png",
  "dresscode-pwa": "/projects/dresscode-pwa.png",
  "Site-de-Loja-Igor-s-Store": "/projects/igors-store.png",
  "app-financas": "/projects/app-financas.png",
};

export function getProjectCover(githubUrl: string): string | undefined {
  const slug = githubUrl.split("/").filter(Boolean).pop();
  return slug ? projectCovers[slug] : undefined;
}
