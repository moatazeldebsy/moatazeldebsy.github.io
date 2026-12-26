export interface LearningResource {
  title: string;
  type: "Newsletter" | "Podcast" | "Community" | "Book" | "Course";
  description: string;
  url: string;
  author?: string;
}

export const learning: LearningResource[] = [
  // Newsletters
  { title: "Platform Weekly", type: "Newsletter", description: "Weekly digest of platform engineering news, jobs, and articles.", url: "https://platformweekly.com" },
  { title: "LeadDev Newsletter", type: "Newsletter", description: "Engineering leadership content, including DevEx and platform topics.", url: "https://leaddev.com/newsletter" },
  { title: "Pragmatic Engineer", type: "Newsletter", description: "Inside scoop on how big tech orgs build software.", url: "https://newsletter.pragmaticengineer.com", author: "Gergely Orosz" },
  { title: "DevEx Digest", type: "Newsletter", description: "Curated DevEx research and case studies.", url: "https://getdx.com/blog" },

  // Podcasts
  { title: "Platform Engineering Podcast", type: "Podcast", description: "Conversations with platform leaders.", url: "https://www.massdriver.cloud/podcast" },
  { title: "Software Engineering Daily", type: "Podcast", description: "Deep technical interviews on infra and platforms.", url: "https://softwareengineeringdaily.com" },
  { title: "The Engineering Room", type: "Podcast", description: "Dave Farley on continuous delivery and platforms.", url: "https://www.youtube.com/c/ContinuousDelivery" },
  { title: "Kubernetes Podcast", type: "Podcast", description: "Weekly Kubernetes and CNCF news.", url: "https://kubernetespodcast.com" },

  // Communities
  { title: "PlatformEngineering.org Slack", type: "Community", description: "Largest Slack community for platform engineers.", url: "https://platformengineering.org/slack-rd" },
  { title: "CNCF Slack", type: "Community", description: "Official Slack for the Cloud Native Computing Foundation.", url: "https://slack.cncf.io" },
  { title: "r/devops", type: "Community", description: "Active subreddit for DevOps and platform discussions.", url: "https://www.reddit.com/r/devops/" },
  { title: "LeadDev Community", type: "Community", description: "Network for engineering leaders.", url: "https://leaddev.com" },

  // Books
  { title: "Team Topologies", type: "Book", description: "Org design for fast flow.", url: "https://teamtopologies.com", author: "Skelton & Pais" },
  { title: "Platform Engineering on Kubernetes", type: "Book", description: "Building IDPs on Kubernetes.", url: "https://www.manning.com/books/platform-engineering-on-kubernetes", author: "Mauricio Salatino" },
  { title: "Accelerate", type: "Book", description: "Science of high-performing tech orgs.", url: "https://itrevolution.com/product/accelerate/", author: "Forsgren, Humble, Kim" },
  { title: "Mobile DevOps Playbook", type: "Book", description: "End-to-end mobile DevOps practices.", url: "https://www.packtpub.com/en-us/product/mobile-devops-playbook-9781803242552", author: "Moataz Eldebsy" },

  // Courses
  { title: "CNCF Platform Engineering Maturity Model", type: "Course", description: "Free framework to assess platform maturity.", url: "https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/" },
  { title: "Backstage Tutorials", type: "Course", description: "Official Backstage learning paths.", url: "https://backstage.io/docs/" },
  { title: "100 Days of Platform Engineering", type: "Course", description: "Free curriculum on this site.", url: "/100-days" },
];

export const learningTypes = ["All", "Newsletter", "Podcast", "Community", "Book", "Course"] as const;
