import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { BlogPost } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeShot, setActiveShot] = useState(0);

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "ctf writeup":
      case "security":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "ai/ml":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "networking":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "research paper":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "data science":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "linux":
      case "soc / noc":
        return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  const allShots = post.screenshots && post.screenshots.length > 0
    ? post.screenshots
    : post.imageUrl
      ? [post.imageUrl]
      : [];

  return (
    <>
      <div className="card-cyber clip-cyber group overflow-hidden relative flex flex-col">
        {post.imageUrl && (
          <button
            type="button"
            onClick={() => { setActiveShot(0); setIsOpen(true); }}
            className="relative overflow-hidden block text-left"
          >
            <img
              src={post.imageUrl}
              alt={post.title}
              loading="lazy"
              className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-darker via-transparent to-transparent" />
            <div className="absolute top-3 left-3 px-2 py-0.5 clip-cyber-sm bg-cyber-darker/80 border border-matrix-green/40 font-mono text-[9px] text-matrix-green tracking-widest">
              INTEL_FILE
            </div>
            {allShots.length > 1 && (
              <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-cyber-darker/90 border border-matrix-green/40 text-matrix-green font-mono text-[10px] rounded">
                <i className="fas fa-images mr-1" />
                {allShots.length} shots
              </span>
            )}
          </button>
        )}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center space-x-2 mb-3">
            <Badge className={`${getCategoryColor(post.category)} border text-[10px] font-mono tracking-wider`}>
              {post.category.toUpperCase()}
            </Badge>
            <span className="text-[10px] font-mono text-slate-500 tracking-wider">
              {formatDate(post.publishedAt)}
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-3 font-hud tracking-wide group-hover:text-matrix-green group-hover:text-glow-green transition-all">
            {post.title}
          </h3>
          <p className="text-slate-300 mb-4 line-clamp-3 text-sm leading-relaxed flex-1">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
            <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
              <i className="fas fa-clock"></i>
              <span>{post.readTime} MIN</span>
            </div>
            <button
              type="button"
              onClick={() => { setActiveShot(0); setIsOpen(true); }}
              className="text-matrix-green hover:text-neon-cyan transition-colors font-mono text-xs tracking-wider"
            >
              ./read_more <i className="fas fa-arrow-right ml-1"></i>
            </button>
          </div>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-cyber-darker border border-matrix-green/30 text-slate-100 max-w-4xl max-h-[90vh] overflow-y-auto clip-cyber shadow-[0_0_40px_rgba(0,255,65,0.15)]">
          <DialogHeader>
            <div className="flex items-center space-x-2 mb-2">
              <Badge className={`${getCategoryColor(post.category)} border text-[10px] font-mono tracking-wider`}>
                {post.category.toUpperCase()}
              </Badge>
              <span className="text-[10px] font-mono text-slate-500">{formatDate(post.publishedAt)}</span>
              <span className="text-[10px] font-mono text-slate-500">• {post.readTime} MIN READ</span>
            </div>
            <DialogTitle className="text-2xl text-matrix-green font-hud text-glow-green">{post.title}</DialogTitle>
            <DialogDescription className="text-slate-400 pt-2 font-mono text-xs">
              {post.excerpt}
            </DialogDescription>
          </DialogHeader>

          {allShots.length > 0 && (
            <div className="mt-3 space-y-3">
              <div className="rounded-lg overflow-hidden border border-slate-700 bg-cyber-dark">
                <img
                  src={allShots[activeShot] || allShots[0]}
                  alt={`${post.title} screenshot ${activeShot + 1}`}
                  className="w-full max-h-[360px] object-contain mx-auto"
                />
              </div>
              {allShots.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {allShots.map((shot, idx) => (
                    <button
                      key={shot}
                      type="button"
                      onClick={() => setActiveShot(idx)}
                      className={`shrink-0 rounded border overflow-hidden transition-all ${
                        activeShot === idx
                          ? "border-matrix-green ring-1 ring-matrix-green"
                          : "border-slate-700 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={shot}
                        alt={`Thumbnail ${idx + 1}`}
                        loading="lazy"
                        className="w-24 h-14 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="my-3 telemetry-divider" />
          <div className="mt-2 text-slate-300 leading-relaxed whitespace-pre-line text-sm">
            {post.content}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default BlogCard;
