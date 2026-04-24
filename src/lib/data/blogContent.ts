// Blog content data
export const blogPosts = [
  {
    id: '1',
    title: 'Understanding Canada Immigration Process',
    excerpt: 'A comprehensive guide to navigating the Canadian immigration system with AI-powered tools.',
    content: `
      <h2>Introduction to Canadian Immigration</h2>
      <p>Canada offers numerous immigration pathways for skilled workers, students, and families. Our AI-powered tools help simplify this complex process.</p>
      
      <h3>Key Immigration Programs</h3>
      <ul>
        <li>Express Entry System</li>
        <li>Provincial Nominee Programs</li>
        <li>Family Sponsorship</li>
        <li>Study Permits</li>
      </ul>
      
      <h3>How Our AI Tools Help</h3>
      <p>Our advanced AI algorithms analyze your profile and match you with the most suitable immigration programs, increasing your chances of success.</p>
    `,
    author: 'Vanhsya Team',
    date: '2024-01-15',
    category: 'Immigration Guide',
    tags: ['Canada', 'Express Entry', 'AI Tools'],
    image: '/images/blog/canada-immigration.jpg',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Australia Skilled Migration: A Complete Guide',
    excerpt: 'Learn about Australia skilled migration process and how to maximize your points.',
    content: `
      <h2>Australia Skilled Migration Overview</h2>
      <p>Australia skilled migration program is designed to attract talented individuals who can contribute to the Australian economy.</p>
      
      <h3>Points-Based System</h3>
      <p>The Australian immigration system uses a points-based approach. Our eligibility calculator helps you understand your current points and how to improve them.</p>
      
      <h3>Key Requirements</h3>
      <ul>
        <li>Age requirements</li>
        <li>English language proficiency</li>
        <li>Skills assessment</li>
        <li>Work experience</li>
      </ul>
    `,
    author: 'Vanhsya Team',
    date: '2024-01-10',
    category: 'Skilled Migration',
    tags: ['Australia', 'Skilled Migration', 'Points System'],
    image: '/images/blog/australia-skilled.jpg',
    readTime: '7 min read'
  },
  {
    id: '3',
    title: 'Protecting Yourself from Immigration Scams',
    excerpt: 'Essential tips to identify and avoid immigration fraud with our AI scam detector.',
    content: `
      <h2>Common Immigration Scams</h2>
      <p>Immigration scams are unfortunately common. Our AI scam detector helps identify potential fraud before you become a victim.</p>
      
      <h3>Red Flags to Watch For</h3>
      <ul>
        <li>Guaranteed visa approval</li>
        <li>Requests for payment via unusual methods</li>
        <li>Unregistered consultants</li>
        <li>Pressure tactics</li>
      </ul>
      
      <h3>How Our AI Scam Detector Works</h3>
      <p>Our advanced AI analyzes communication patterns, website authenticity, and consultant credentials to protect you from fraud.</p>
    `,
    author: 'Vanhsya Team',
    date: '2024-01-05',
    category: 'Safety Guide',
    tags: ['Scam Protection', 'Safety', 'AI Tools'],
    image: '/images/blog/scam-protection.jpg',
    readTime: '4 min read'
  }
];

export const blogCategories = [
  'All',
  'Immigration Guide',
  'Skilled Migration',
  'Study Abroad',
  'Safety Guide',
  'AI Tools',
  'Country Updates'
];

export const blogTags = [
  'Canada',
  'Australia',
  'USA',
  'UK',
  'Germany',
  'Express Entry',
  'Skilled Migration',
  'Study Permits',
  'Work Permits',
  'Family Sponsorship',
  'AI Tools',
  'Scam Protection',
  'Points System',
  'Eligibility',
  'Document Preparation'
];

export function getBlogPost(id: string) {
  return blogPosts.find(post => post.id === id);
}

export function getRelatedPosts(currentPostId: string, category: string, limit: number = 3) {
  return blogPosts
    .filter(post => post.id !== currentPostId && post.category === category)
    .slice(0, limit);
}

export function getPostsByCategory(category: string) {
  if (category === 'All') return blogPosts;
  return blogPosts.filter(post => post.category === category);
}

export function getPostsByTag(tag: string) {
  return blogPosts.filter(post => post.tags.includes(tag));
}