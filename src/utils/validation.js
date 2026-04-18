export const isValidGitHubRepoUrl = (url) => {
  const regex =
    /^(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/;
  return regex.test(url.trim());
};
