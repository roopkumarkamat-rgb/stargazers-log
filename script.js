const repositoryList = document.querySelector("#repository-list");
const listStatus = document.querySelector("#list-status");

function createRepositoryCard(event) {
  const { repository, starredAt } = event;
  const item = document.createElement("li");
  const card = document.createElement("article");
  const heading = document.createElement("h3");
  const link = document.createElement("a");
  const description = document.createElement("p");
  const date = document.createElement("time");

  card.className = "repository-card";
  link.href = `https://github.com/${encodeURIComponent(repository.owner)}/${encodeURIComponent(repository.name)}`;
  link.textContent = `${repository.owner}/${repository.name}`;
  heading.append(link);
  description.textContent = repository.description;
  date.dateTime = starredAt;
  date.textContent = `Starred ${new Date(`${starredAt}T00:00:00`).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric"
  })}`;

  card.append(heading, description, date);
  item.append(card);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const events = await response.json();
    if (!Array.isArray(events)) {
      throw new Error("The repository data must be a list.");
    }

    repositoryList.replaceChildren(...events.map(createRepositoryCard));
    listStatus.textContent = events.length
      ? `${events.length} repositories`
      : "No starred repositories yet.";
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    listStatus.textContent = "Could not load repositories. Please try again later.";
  }
}

loadRepositories();
