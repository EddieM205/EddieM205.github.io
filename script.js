const url = "https://api.github.com/users/EddieM205";
async function fetchData() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("could not fetch resource");
    }
    const data = await response.json();
    // Map GitHub data fields to element IDs
    const gitInfo = {
      company: data.company,
      "full-name": data.name?.replace(
        ": Fullstack Developer | Passionate Coder",
        ""
      ),
      username: `@${data.login}`,
      bio: data.bio,
      image: data.avatar_url,
      position: data.name?.replace("Eddie Miamen :", ""),
      repos: data.public_repos,
      githubLink: data.html_url,
    };
    // console.log(data);
    // Update text fields
    Object.entries(gitInfo).forEach(([id, value]) => {
      const items = document.getElementById(id);
      if (items && value) {
        items.textContent = value;
      }
    });
    const profileImage = document.getElementById("circle-avatar");
    if (profileImage && gitInfo.image) profileImage.src = gitInfo.image;
    const gitHubLink = document.getElementById("github-link");
    gitHubLink.href = data.html_url;
  } catch (error) {
    console.error(error);
  }
}
fetchData();

// Fetch Repos Data and Convert data to Json
// GitHub Repos data fields
const reposAPI = "https://api.github.com/users/EddieM205/repos";

async function fetchRepos() {
  try {
    const resp = await fetch(reposAPI);
    if (!resp.ok) {
      throw new Error("could not fetch Repo");
    }

    const repos = await resp.json();
    const repoList = document.getElementById("repo-list");

    repos.forEach((repo) => {
      const card = document.createElement("div");
      card.className = "repo-card";
      card.innerHTML = `
        <a href="${repo.html_url}" target="_blank">${repo.name}</a>
        <p>⭐ ${repo.stargazers_count}</p>
      `;
      repoList.appendChild(card);
    });

    console.log(repos);
  } catch (error) {
    console.error(error);
  }
}
fetchRepos();
