export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    bio: string;
  };
  publishedAt: string;
  publishDate?: string; // For backward compatibility
  updatedAt?: string;
  category: string;
  tags: string[];
  readTime: number;
  featured: boolean;
  image: string;
  slug: string;
  views?: number; // Optional for backward compatibility
  likes?: number; // Optional for backward compatibility
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  icon?: string; // Optional for backward compatibility
  count?: number; // Optional for backward compatibility
}

export const blogCategories: BlogCategory[] = [
  {
    id: 'immigration-news',
    name: 'Immigration News',
    slug: 'immigration-news',
    description: 'Latest updates and changes in immigration policies',
    color: 'blue',
    count: 12
  },
  {
    id: 'visa-guides',
    name: 'Visa Guides',
    slug: 'visa-guides',
    description: 'Comprehensive guides for different visa types',
    color: 'green',
    count: 18
  },
  {
    id: 'success-stories',
    name: 'Success Stories',
    slug: 'success-stories',
    description: 'Real client experiences and achievements',
    color: 'purple',
    count: 8
  },
  {
    id: 'tips-advice',
    name: 'Tips & Advice',
    slug: 'tips-advice',
    description: 'Expert advice for immigration success',
    color: 'orange',
    count: 15
  },
  {
    id: 'country-guides',
    name: 'Country Guides',
    slug: 'country-guides',
    description: 'Detailed information about immigration destinations',
    color: 'teal',
    count: 10
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Complete Guide to Canadian Express Entry System 2024',
    excerpt: 'Everything you need to know about the Express Entry system, including recent changes, eligibility requirements, and tips for improving your CRS score.',
    content: `
      <h2>Understanding the Express Entry System</h2>
      <p>The Express Entry system is Canada's flagship immigration program, designed to select skilled workers for permanent residence. Launched in 2015, it has become the primary pathway for economic immigrants to Canada.</p>
      
      <h3>How Express Entry Works</h3>
      <p>Express Entry is not an immigration program itself, but rather a system that manages applications for three federal economic immigration programs:</p>
      <ul>
        <li>Federal Skilled Worker Program (FSWP)</li>
        <li>Canadian Experience Class (CEC)</li>
        <li>Federal Skilled Trades Program (FSTP)</li>
      </ul>
      
      <h3>Comprehensive Ranking System (CRS)</h3>
      <p>The CRS is a points-based system used to assess and score your profile. Points are awarded based on factors such as:</p>
      <ul>
        <li>Age (maximum 110 points)</li>
        <li>Education (maximum 150 points)</li>
        <li>Language proficiency (maximum 160 points)</li>
        <li>Work experience (maximum 80 points)</li>
        <li>Arranged employment (50 or 200 points)</li>
        <li>Canadian education (15 or 30 points)</li>
      </ul>
      
      <h3>Recent Changes in 2024</h3>
      <p>Immigration, Refugees and Citizenship Canada (IRCC) has introduced several changes to improve the system:</p>
      <ul>
        <li>Category-based selection draws</li>
        <li>Increased focus on French language proficiency</li>
        <li>Priority for healthcare workers and STEM professionals</li>
      </ul>
      
      <h3>Tips to Improve Your CRS Score</h3>
      <ol>
        <li><strong>Improve Language Skills:</strong> Take IELTS or CELPIP for English, TEF or TCF for French</li>
        <li><strong>Get Educational Credential Assessment (ECA):</strong> Have your foreign credentials assessed</li>
        <li><strong>Gain Canadian Work Experience:</strong> Consider temporary work permits</li>
        <li><strong>Secure a Job Offer:</strong> A valid job offer can add significant points</li>
        <li><strong>Consider Provincial Nominee Program (PNP):</strong> A provincial nomination adds 600 points</li>
      </ol>
      
      <h3>Application Process</h3>
      <p>The Express Entry process involves several steps:</p>
      <ol>
        <li>Determine your eligibility</li>
        <li>Prepare your documents</li>
        <li>Create your Express Entry profile</li>
        <li>Receive an Invitation to Apply (ITA)</li>
        <li>Submit your complete application</li>
        <li>Wait for processing (usually 6 months)</li>
      </ol>
      
      <p>With proper preparation and understanding of the system, Express Entry can be your pathway to Canadian permanent residence. Consider consulting with immigration experts to maximize your chances of success.</p>
    `,
    author: {
      name: 'Sarah Johnson',
      avatar: '/images/authors/sarah-johnson.jpg',
      bio: 'Regulated Canadian Immigration Consultant (RCIC) with over 8 years of experience helping clients navigate the Express Entry system.'
    },
    publishedAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    category: 'visa-guides',
    tags: ['Express Entry', 'Canada', 'Permanent Residence', 'CRS Score'],
    readTime: 8,
    featured: true,
    image: '/images/blog/express-entry-guide.jpg',
    slug: 'complete-guide-canadian-express-entry-2024'
  },
  {
    id: '2',
    title: 'Australia Skilled Migration: Points Test Changes 2024',
    excerpt: 'Recent updates to Australia\'s SkillSelect points test and what they mean for prospective migrants seeking permanent residence.',
    content: `
      <h2>Australia's Skilled Migration Program Overview</h2>
      <p>Australia's skilled migration program is designed to attract skilled workers who can contribute to the country's economic growth. The program uses a points-based system to assess applicants.</p>
      
      <h3>Key Visa Subclasses</h3>
      <ul>
        <li><strong>Subclass 189:</strong> Skilled Independent visa</li>
        <li><strong>Subclass 190:</strong> Skilled Nominated visa</li>
        <li><strong>Subclass 491:</strong> Skilled Work Regional (Provisional) visa</li>
      </ul>
      
      <h3>Points Test Factors</h3>
      <p>The points test assesses candidates based on:</p>
      <ul>
        <li>Age (25-65 years): Up to 30 points</li>
        <li>English language ability: Up to 20 points</li>
        <li>Skilled employment experience: Up to 20 points</li>
        <li>Educational qualifications: Up to 20 points</li>
        <li>Australian study requirement: 5 points</li>
        <li>Specialist education qualification: 10 points</li>
        <li>Professional Year: 5 points</li>
        <li>Community language: 5 points</li>
        <li>Partner skills: Up to 10 points</li>
      </ul>
      
      <h3>2024 Changes</h3>
      <p>The Australian government has introduced several changes:</p>
      <ul>
        <li>Increased English language requirements</li>
        <li>New occupation lists with updated skill assessments</li>
        <li>Enhanced regional migration pathways</li>
        <li>Streamlined processing for priority occupations</li>
      </ul>
      
      <h3>Application Strategy</h3>
      <p>To maximize your chances:</p>
      <ol>
        <li>Achieve the highest possible English score</li>
        <li>Gain relevant work experience</li>
        <li>Consider state nomination opportunities</li>
        <li>Explore regional migration options</li>
      </ol>
    `,
    author: {
      name: 'Michael Chen',
      avatar: '/images/authors/michael-chen.jpg',
      bio: 'Migration Agent (MARA) specializing in Australian skilled migration with 10+ years of experience.'
    },
    publishedAt: '2024-01-10T09:00:00Z',
    category: 'visa-guides',
    tags: ['Australia', 'Skilled Migration', 'Points Test', 'SkillSelect'],
    readTime: 6,
    featured: true,
    image: '/images/blog/australia-skilled-migration.jpg',
    slug: 'australia-skilled-migration-points-test-2024'
  },
  {
    id: '3',
    title: 'UK Global Talent Visa: A Complete Guide for Tech Professionals',
    excerpt: 'How tech professionals can leverage the UK Global Talent visa for fast-track immigration to the United Kingdom.',
    content: `
      <h2>Understanding the Global Talent Visa</h2>
      <p>The UK Global Talent visa is designed for individuals who are leaders or potential leaders in academia, research, arts and culture, or digital technology.</p>
      
      <h3>Eligibility for Tech Professionals</h3>
      <p>Tech professionals can qualify through:</p>
      <ul>
        <li>Exceptional talent in digital technology</li>
        <li>Exceptional promise in digital technology</li>
        <li>Endorsement from Tech Nation</li>
      </ul>
      
      <h3>Application Process</h3>
      <ol>
        <li>Get endorsed by Tech Nation</li>
        <li>Apply for the visa</li>
        <li>Provide biometric information</li>
        <li>Attend visa appointment if required</li>
      </ol>
      
      <h3>Benefits</h3>
      <ul>
        <li>No job offer required</li>
        <li>Flexible work arrangements</li>
        <li>Path to settlement after 3 years</li>
        <li>Include family members</li>
      </ul>
      
      <h3>Evidence Requirements</h3>
      <p>Applicants must demonstrate:</p>
      <ul>
        <li>Technical expertise</li>
        <li>Innovation and impact</li>
        <li>Leadership potential</li>
        <li>Commercial success or potential</li>
      </ul>
    `,
    author: {
      name: 'Emma Thompson',
      avatar: '/images/authors/emma-thompson.jpg',
      bio: 'UK immigration solicitor with expertise in Global Talent visas and tech sector immigration.'
    },
    publishedAt: '2024-01-08T11:00:00Z',
    category: 'visa-guides',
    tags: ['UK', 'Global Talent', 'Tech Visa', 'Digital Technology'],
    readTime: 5,
    featured: false,
    image: '/images/blog/uk-global-talent-visa.jpg',
    slug: 'uk-global-talent-visa-tech-professionals'
  },
  {
    id: '4',
    title: 'From Student to Permanent Resident: Success Story',
    excerpt: 'How Priya transformed her student visa into permanent residence in Canada through strategic planning and expert guidance.',
    content: `
      <h2>Priya's Journey: From International Student to Canadian PR</h2>
      <p>Meet Priya Sharma, a software engineer from India who successfully transitioned from an international student to a Canadian permanent resident in just 3 years.</p>
      
      <h3>The Beginning</h3>
      <p>Priya arrived in Canada in 2020 to pursue her Master's in Computer Science at the University of Toronto. Like many international students, she had dreams of building a career in Canada but wasn't sure about the immigration process.</p>
      
      <h3>Strategic Planning</h3>
      <p>During her studies, Priya focused on:</p>
      <ul>
        <li>Maintaining excellent academic performance</li>
        <li>Improving her English language skills</li>
        <li>Gaining Canadian work experience through co-op programs</li>
        <li>Building professional networks</li>
      </ul>
      
      <h3>Post-Graduation Work Permit</h3>
      <p>After graduation, Priya obtained a 3-year Post-Graduation Work Permit (PGWP) and secured a full-time position as a Software Developer at a tech company in Toronto.</p>
      
      <h3>Express Entry Success</h3>
      <p>With one year of Canadian work experience, Priya created her Express Entry profile. Her CRS score was 472 points, which included:</p>
      <ul>
        <li>Age: 30 points</li>
        <li>Education: 135 points (Master's degree)</li>
        <li>Language: 136 points (IELTS 8.5)</li>
        <li>Work experience: 80 points</li>
        <li>Canadian education: 15 points</li>
      </ul>
      
      <h3>The Result</h3>
      <p>Priya received her Invitation to Apply (ITA) in the next draw and successfully obtained her Confirmation of Permanent Residence (COPR) within 6 months.</p>
      
      <h3>Key Takeaways</h3>
      <ul>
        <li>Start planning early during your studies</li>
        <li>Focus on improving language scores</li>
        <li>Gain Canadian work experience</li>
        <li>Consider professional guidance</li>
        <li>Stay updated with immigration changes</li>
      </ul>
      
      <p>"The key was having a clear plan from day one and working with VANHSYA's experts who guided me through each step," says Priya.</p>
    `,
    author: {
      name: 'David Kumar',
      avatar: '/images/authors/david-kumar.jpg',
      bio: 'Immigration consultant specializing in student-to-PR pathways with 6 years of experience.'
    },
    publishedAt: '2024-01-05T14:00:00Z',
    category: 'success-stories',
    tags: ['Success Story', 'Student Visa', 'Canada PR', 'Express Entry'],
    readTime: 4,
    featured: false,
    image: '/images/blog/student-to-pr-success.jpg',
    slug: 'student-to-permanent-resident-success-story'
  },
  {
    id: '5',
    title: 'Common Immigration Mistakes to Avoid in 2024',
    excerpt: 'Learn about the most common immigration mistakes that can delay or derail your application, and how to avoid them.',
    content: `
      <h2>Top Immigration Mistakes That Can Cost You</h2>
      <p>Immigration applications are complex, and even small mistakes can lead to delays, refusals, or additional costs. Here are the most common mistakes we see and how to avoid them.</p>
      
      <h3>1. Incomplete or Inaccurate Documentation</h3>
      <p>This is the most common reason for application delays or refusals.</p>
      <ul>
        <li><strong>Missing documents:</strong> Always use the document checklist</li>
        <li><strong>Expired documents:</strong> Check validity dates before submission</li>
        <li><strong>Poor translations:</strong> Use certified translators only</li>
        <li><strong>Inconsistent information:</strong> Ensure all forms match exactly</li>
      </ul>
      
      <h3>2. Language Test Mistakes</h3>
      <p>Language proficiency is crucial for most immigration programs.</p>
      <ul>
        <li>Taking the wrong test (IELTS vs CELPIP)</li>
        <li>Not preparing adequately</li>
        <li>Using expired test results</li>
        <li>Not understanding minimum requirements</li>
      </ul>
      
      <h3>3. Educational Credential Assessment Errors</h3>
      <p>Foreign credentials must be properly assessed.</p>
      <ul>
        <li>Using the wrong assessment body</li>
        <li>Incomplete academic records</li>
        <li>Not getting transcripts directly from institutions</li>
        <li>Misunderstanding equivalency results</li>
      </ul>
      
      <h3>4. Work Experience Documentation Issues</h3>
      <p>Proving work experience can be challenging.</p>
      <ul>
        <li>Insufficient reference letters</li>
        <li>Missing employment contracts</li>
        <li>Incorrect NOC classification</li>
        <li>Gaps in employment history</li>
      </ul>
      
      <h3>5. Medical and Police Certificate Delays</h3>
      <p>These documents have specific requirements and timelines.</p>
      <ul>
        <li>Not booking medical exams early</li>
        <li>Using non-panel physicians</li>
        <li>Obtaining police certificates too early</li>
        <li>Missing certificates from all countries lived in</li>
      </ul>
      
      <h3>6. Financial Documentation Problems</h3>
      <p>Proof of funds must meet specific requirements.</p>
      <ul>
        <li>Insufficient bank statements</li>
        <li>Large unexplained deposits</li>
        <li>Using borrowed funds</li>
        <li>Not meeting minimum requirements</li>
      </ul>
      
      <h3>7. Application Timing Mistakes</h3>
      <p>Timing can significantly impact your application.</p>
      <ul>
        <li>Applying too early or too late</li>
        <li>Not considering processing times</li>
        <li>Missing application deadlines</li>
        <li>Not updating profiles regularly</li>
      </ul>
      
      <h3>How to Avoid These Mistakes</h3>
      <ol>
        <li><strong>Start early:</strong> Begin preparation well in advance</li>
        <li><strong>Use checklists:</strong> Follow official government checklists</li>
        <li><strong>Double-check everything:</strong> Review all information multiple times</li>
        <li><strong>Get professional help:</strong> Consider hiring qualified consultants</li>
        <li><strong>Stay updated:</strong> Immigration rules change frequently</li>
        <li><strong>Keep copies:</strong> Maintain copies of all documents</li>
        <li><strong>Follow up:</strong> Monitor your application status regularly</li>
      </ol>
      
      <p>Remember, prevention is better than cure. Taking time to prepare properly can save you months of delays and additional costs.</p>
    `,
    author: {
      name: 'Lisa Rodriguez',
      avatar: '/images/authors/lisa-rodriguez.jpg',
      bio: 'Senior immigration consultant with 12 years of experience helping clients avoid common pitfalls.'
    },
    publishedAt: '2024-01-03T16:00:00Z',
    category: 'tips-advice',
    tags: ['Immigration Tips', 'Common Mistakes', 'Application Guide', 'Best Practices'],
    readTime: 7,
    featured: true,
    image: '/images/blog/immigration-mistakes-avoid.jpg',
    slug: 'common-immigration-mistakes-avoid-2024'
  }
];

export const getFeaturedPosts = (): BlogPost[] => {
  return blogPosts.filter(post => post.featured);
};

export const getPostsByCategory = (categoryId: string): BlogPost[] => {
  if (categoryId === 'all') return blogPosts;
  return blogPosts.filter(post => post.category === categoryId);
};

export const getPostById = (id: string): BlogPost | undefined => {
  return blogPosts.find(post => post.id === id);
};

export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getRelatedPosts = (currentPostId: string, limit: number = 3): BlogPost[] => {
  const currentPost = getPostById(currentPostId);
  if (!currentPost) return [];
  
  const relatedPosts = blogPosts
    .filter(post => 
      post.id !== currentPostId && 
      (post.category === currentPost.category || 
       post.tags.some(tag => currentPost.tags.includes(tag)))
    )
    .slice(0, limit);
    
  return relatedPosts;
};

export const searchPosts = (query: string): BlogPost[] => {
  const lowercaseQuery = query.toLowerCase();
  return blogPosts.filter(post =>
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    post.author.name.toLowerCase().includes(lowercaseQuery)
  );
};

export default {
  blogPosts,
  blogCategories,
  getFeaturedPosts,
  getPostsByCategory,
  getPostById,
  getPostBySlug,
  getRelatedPosts,
  searchPosts
};