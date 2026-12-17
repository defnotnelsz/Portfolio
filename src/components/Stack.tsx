import React from 'react';
import { stack } from '../data/stack';
import { motion } from 'framer-motion';

const technologyDescriptions: Record<string, string> = {
  React: 'JavaScript library for building component-based user interfaces.',
  TypeScript: 'Typed superset of JavaScript used to catch errors during development.',
  JavaScript: 'Programming language used for browser and server applications.',
  'Next.js': 'React framework for routing, rendering, and full-stack web features.',
  Vite: 'Development server and build tool for modern web projects.',
  'Tailwind CSS': 'Utility-first CSS framework for composing interface styles.',
  'Framer Motion': 'React animation library for interface transitions and gestures.',
  'Styled Components': 'CSS-in-JS library for component-scoped styles.',
  Prettier: 'Code formatter that keeps source files consistently styled.',
  Webpack: 'Module bundler that builds application assets and dependencies.',
  ESLint: 'Static analysis tool for finding code issues and enforcing rules.',
  'Vue.js': 'JavaScript framework for building component-based interfaces.',
  Python: 'General-purpose programming language used in application and data work.',
  FastAPI: 'Python framework for building typed HTTP APIs.',
  PostgreSQL: 'Relational database with SQL, transactions, and extensible data types.',
  Laravel: 'PHP framework for web applications and server-side APIs.',
  'Node.js': 'JavaScript runtime for server-side and command-line applications.',
  Java: 'General-purpose, object-oriented programming language and runtime.',
  'Express.js': 'Minimal web framework for Node.js services and APIs.',
  AWS: 'Cloud platform offering compute, storage, networking, and managed services.',
  'GitHub Actions': 'Workflow automation for repository checks and deployments.',
  'AWS CloudFormation': 'Infrastructure as code for defining AWS resources.',
  Docker: 'Container tooling for packaging applications and their runtime dependencies.',
  Git: 'Version control system for tracking source changes.',
  GitHub: 'Git hosting platform for repositories and collaboration.',
  GitLab: 'Git hosting and DevOps platform for source collaboration.',
  'VS Code': 'Source code editor with extensions and integrated debugging tools.',
  'JetBrains IntelliJ': 'Integrated development environment for Java and other languages.',
  Discord: 'Communication platform for voice, text, and community channels.',
  Teams: 'Workplace communication and collaboration platform.',
};

export const Stack: React.FC = () => {
  return (
    <section id="stack" className="py-16 md:py-20 lg:py-24 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="mb-10 md:mb-12">
        <div className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-2">
          TECHNOLOGY MATRIX &middot; {stack.length} DISCIPLINES
        </div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
          <span className="text-zinc-400 font-mono text-sm mr-3 font-normal">03</span>
          STACK
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {stack.map((cat, i) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="border border-zinc-200 dark:border-zinc-800 p-5 bg-white dark:bg-[#0a0a0a] frame-corner group hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-100 dark:border-zinc-900 font-mono text-[11px]">
              <span className="font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
                [ 0{i + 1} // {cat.category} ]
              </span>
              <span className="text-zinc-400 dark:text-zinc-500">
                {cat.items.length} items
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <abbr
                  key={item}
                  title={technologyDescriptions[item]}
                  aria-label={`${item}: ${technologyDescriptions[item]}`}
                  tabIndex={0}
                  className="not-italic no-underline px-2.5 py-1 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xs font-mono text-xs text-zinc-700 dark:text-zinc-300 bg-zinc-50/60 dark:bg-zinc-900/40 hover:-translate-y-px hover:border-zinc-400 dark:hover:border-zinc-600 transition-[transform,border-color] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
                >
                  {item}
                </abbr>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
