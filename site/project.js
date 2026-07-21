async function loadProject() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');

    if (!slug) {
        renderNotFound();
        return;
    }

    try {
        const response = await fetch('../projects.json');
        const projects = await response.json();
        const project = projects.find(p => slugify(p.ProjectName) === slug);

        if (!project) {
            renderNotFound();
            return;
        }

        document.title = project.ProjectName;
        document.getElementById('project-name').textContent = project.ProjectName;
        document.getElementById('project-title').textContent = project.ProjectName;
        document.getElementById('project-description').textContent = project.Description;
        document.getElementById('project-image').src = project.ProjectImage;
        //document.getElementById('project-video').href = project.ProjectVideo;

    } catch (error) {
        console.error('Error loading project:', error);
        renderNotFound();
    }
}

function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

function renderNotFound() {
    document.title = 'Project not found';
    const title = document.getElementById('project-title');
    const description = document.getElementById('project-description');

    if (title) title.textContent = 'Project not found';
    if (description) description.textContent = 'The requested project does not exist.';
}

loadProject();