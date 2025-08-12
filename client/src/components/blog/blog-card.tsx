import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BlogPost } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "ctf writeup":
        return "bg-red-500/20 text-red-400";
      case "ai/ml":
        return "bg-purple-500/20 text-purple-400";
      case "networking":
        return "bg-blue-500/20 text-blue-400";
      case "bug bounty":
        return "bg-yellow-500/20 text-yellow-400";
      case "data science":
        return "bg-green-500/20 text-green-400";
      case "linux":
        return "bg-cyan-500/20 text-cyan-400";
      default:
        return "bg-slate-500/20 text-slate-400";
    }
  };

  return (
    <Card className="bg-cyber-light/50 backdrop-blur-sm border-slate-700 hover:border-matrix-green transition-all duration-300 group overflow-hidden">
      {post.imageUrl && (
        <img 
          src={post.imageUrl} 
          alt={post.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      )}
      <CardContent className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <Badge className={`${getCategoryColor(post.category)} text-xs font-mono`}>
            {post.category.toUpperCase()}
          </Badge>
          <span className="text-xs text-slate-400">{formatDate(post.publishedAt)}</span>
        </div>
        <h3 className="text-xl font-semibold mb-3 group-hover:text-matrix-green transition-colors">
          {post.title}
        </h3>
        <p className="text-slate-300 mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <i className="fas fa-clock"></i>
            <span>{post.readTime} min read</span>
          </div>
          <a href="#" className="text-matrix-green hover:text-neon-cyan transition-colors">
            Read More <i className="fas fa-arrow-right ml-1"></i>
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogCard;
