import { Link } from "wouter";
import { blogPosts } from "@/lib/constants";
import BlogCard from "@/components/blog/blog-card";

const Blog = () => {
  return (
    <section className="py-20 pt-32 bg-cyber-dark/50 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-matrix-green font-mono">$</span> Blog & Writeups
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Technical writeups, CTF solutions, and cybersecurity insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* View All Posts Button */}
        <div className="text-center mt-12">
          <Link
            href="#"
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-matrix-green to-neon-cyan text-cyber-dark font-semibold rounded-lg hover:animate-glow transition-all duration-300"
          >
            View All Posts
            <i className="fas fa-arrow-right ml-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Blog;
