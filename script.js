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
    if (getImage && gitInfo.image) profileImage.src = getData.image;
    const gitHubLink = document.getElementById("github-link");
    gitHubLink.href = data.html_url;
  } catch (error) {
    console.error(error);
  }
}
fetchData();

// GitHub Repos data fields
// Fetch Repos Data and Convert data to Json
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
      const li = document.createElement("li");
      li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a> ⭐ ${repo.stargazers_count}`;
      repoList.appendChild(li);
    });
    console.log(repos);
  } catch (error) {
    console.error(error);
  }
}
fetchRepos();
