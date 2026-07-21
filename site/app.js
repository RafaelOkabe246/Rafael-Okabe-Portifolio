


async function loadProjects(){
    try{
        const response = await fetch('projects.json');
        const projects = await response.json();
        console.log(`Loaded ${projects.length} items`);
        console.log("worked");
        return projects;
    } catch (error) {
        console.error("Error loading projects:", error);
    }
}

const projectsData = loadProjects();

function loadTable(projectsData) {
    const tableBody = document.getElementById('projects-table-body');

    projectsData.then(projects => {
        projects.forEach(project => {
            setUpProjectHtmlPage(project);
            setUpTableCard(project, tableBody);
        });
    });
}

function setUpTableCard(projectData, tableBody) {
    const row = document.createElement('tr');
    row.classList.add('project-row');
    row.addEventListener('click', () => {
        window.location.href = projectData.projectPagePath;
    });

    const nameCell = document.createElement('td');
    nameCell.dataset.label = 'Project';
    nameCell.textContent = projectData.ProjectName;

    const descriptionCell = document.createElement('td');
    descriptionCell.dataset.label = 'Description';
    descriptionCell.textContent = projectData.Description;

    row.appendChild(nameCell);
    row.appendChild(descriptionCell);
    tableBody.appendChild(row);
}

function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

function setUpProjectHtmlPage(projectData) {
    const slug = slugify(projectData.ProjectName || 'project');
    projectData.slug = slug;
    projectData.projectPagePath = `Projects/project.html?slug=${encodeURIComponent(slug)}`;
}

loadTable(projectsData);










