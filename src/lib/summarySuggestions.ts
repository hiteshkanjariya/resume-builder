interface SuggestionInput {
  jobTitle: string;
  yearsOfExperience: number;
  skills: string[];
  industry: string;
}

export function generateSummarySuggestions({
  jobTitle,
  yearsOfExperience,
  skills,
  industry,
}: SuggestionInput): string[] {
  const title = jobTitle.trim() || 'Professional';
  const yearsStr = yearsOfExperience > 0 
    ? `${yearsOfExperience}+ years` 
    : 'extensive';
  
  const skillList = skills.filter(Boolean);
  const skillsPhrase = skillList.length > 0
    ? `expert knowledge in ${skillList.slice(0, 3).join(', ')}${skillList.length > 3 ? `, and ${skillList[3]}` : ''}`
    : 'a strong foundation in modern methodologies';

  const industryStr = industry.trim() 
    ? ` within the ${industry.trim()} sector` 
    : '';

  // Template 1: Classic & Executive
  const executive = `Highly accomplished ${title} with ${yearsStr} of proven experience${industryStr}. Demonstrated track record of driving operational efficiency, leading cross-functional teams, and executing strategic initiatives. Combining ${skillsPhrase} with a dedication to delivering high-impact solutions that align with corporate objectives.`;

  // Template 2: Results-driven & Technical
  const resultsDriven = `Results-oriented ${title} specializing in performance optimization and scalable solutions${industryStr}. Leverage ${yearsStr} of expertise to build, optimize, and streamline complex systems. Proficient in ${skillList.slice(0, 4).join(', ') || 'advanced industry technologies'}, with a consistent history of executing project deliverables ahead of schedule and exceeding key business metrics.`;

  // Template 3: Creative & Contemporary
  const creative = `Forward-thinking and collaborative ${title} passionate about building engaging user-centric experiences and pioneering creative workflows. Bringing ${yearsStr} of industry experience${industryStr}, backed by ${skillsPhrase}. Eager to leverage a diverse skillset and a growth mindset to drive innovation, foster team success, and tackle complex design challenges.`;

  return [executive, resultsDriven, creative];
}
