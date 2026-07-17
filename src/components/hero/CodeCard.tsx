import { motion } from 'framer-motion';

/** Decorative, syntax-highlighted "service" snippet shown beside the hero copy. */
export function CodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-md"
    >
      <div className="absolute -inset-1 rounded-2xl bg-accent-gradient opacity-20 blur-xl" />
      <div className="card-surface relative overflow-hidden">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
          <span className="ml-2 font-mono text-xs text-content-subtle">EndpointController.java</span>
        </div>

        {/* Code body */}
        <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
          <code>
            <span className="text-cyan-glow">@RestController</span>
            {'\n'}
            <span className="text-cyan-glow">@RequestMapping</span>
            <span className="text-content-muted">(</span>
            <span className="text-accent-soft">"/api/v1"</span>
            <span className="text-content-muted">)</span>
            {'\n'}
            <span className="text-purple-400">public class</span>{' '}
            <span className="text-content">EndpointController</span>{' '}
            <span className="text-content-muted">{'{'}</span>
            {'\n\n'}
            {'  '}
            <span className="text-cyan-glow">@GetMapping</span>
            <span className="text-content-muted">(</span>
            <span className="text-accent-soft">"/health"</span>
            <span className="text-content-muted">)</span>
            {'\n'}
            {'  '}
            <span className="text-purple-400">public</span>{' '}
            <span className="text-content">ResponseEntity</span>
            <span className="text-content-muted">&lt;</span>
            <span className="text-content">Status</span>
            <span className="text-content-muted">&gt;</span>{' '}
            <span className="text-yellow-300">status</span>
            <span className="text-content-muted">() {'{'}</span>
            {'\n'}
            {'    '}
            <span className="text-purple-400">return</span>{' '}
            <span className="text-content">ResponseEntity</span>
            <span className="text-content-muted">.</span>
            <span className="text-yellow-300">ok</span>
            <span className="text-content-muted">(</span>
            <span className="text-content">Status</span>
            <span className="text-content-muted">.</span>
            <span className="text-accent-soft">UP</span>
            <span className="text-content-muted">);</span>
            {'\n'}
            {'  '}
            <span className="text-content-muted">{'}'}</span>
            {'\n'}
            <span className="text-content-muted">{'}'}</span>
          </code>
        </pre>
      </div>
    </motion.div>
  );
}
