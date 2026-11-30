const technologies = [
  { name: 'HTML5', icon: 'html-icon.svg', category: 'Languages & Markup' },
  { name: 'CSS', icon: 'css-icon.svg', category: 'Languages & Markup' },
  { name: 'JavaScript', icon: 'javascript-icon.svg', category: 'Languages & Markup' },
  { name: 'TypeScript', icon: 'typescript-icon.svg', category: 'Languages & Markup' },
  { name: 'Python', icon: 'python-icon.svg', category: 'Languages & Markup' },
  { name: 'Java', icon: 'java-icon.svg', category: 'Languages & Markup' },
  { name: 'C', icon: 'c-icon.svg', category: 'Languages & Markup' },
  { name: 'C++', icon: 'cpp-icon.svg', category: 'Languages & Markup' },
  { name: 'Rust', icon: 'rust-icon.svg', category: 'Languages & Markup' },
  { name: 'Tailwind', icon: 'tailwind-icon.svg', category: 'Frameworks & Libraries' },
  { name: 'React', icon: 'react-icon.svg', category: 'Frameworks & Libraries' },
  { name: 'Django', icon: 'django-icon.svg', category: 'Frameworks & Libraries' },
  { name: 'Laravel', icon: 'laravel-icon.svg', category: 'Frameworks & Libraries' },
  { name: 'Git', icon: 'git-icon.svg', category: 'Tools & Platforms' },
  { name: 'Docker', icon: 'docker-icon.svg', category: 'Tools & Platforms' },
  { name: 'Copilot', icon: 'copilot-icon.svg', category: 'Tools & Platforms' },
  { name: 'Supabase', icon: 'supabase-icon.svg', category: 'Tools & Platforms' },
  { name: 'Github', icon: 'github-icon.svg', category: 'Tools & Platforms' },
];

function renderTechStack() {
  const container = document.getElementById('techstack-container');

  if (!container) return;

  container.replaceChildren();

  technologies.forEach(tech => {
    let group = Array.from(container.children).find(
      element => element.dataset.category === tech.category
    );

    if (!group) {
      group = document.createElement('div');
      group.className = 'tech-stack-group';
      group.dataset.category = tech.category;

      const heading = document.createElement('h4');
      heading.textContent = tech.category;
      const list = document.createElement('ul');
      list.className = 'tech-stack-list';
      group.append(heading, list);
      container.appendChild(group);
    }

    const item = document.createElement('li');
    item.className = 'tech-stack-item';
    const icon = document.createElement('img');
    icon.src = `images/technologies/${tech.icon}`;
    icon.alt = '';
    const name = document.createElement('span');
    name.textContent = tech.name;
    item.append(icon, name);
    group.querySelector('ul').appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', renderTechStack);
