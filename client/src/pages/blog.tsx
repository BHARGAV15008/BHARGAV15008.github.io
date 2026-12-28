import { useState } from "react";
import { blogPosts } from "@/lib/constants";
import BlogCard from "@/components/blog/blog-card";
import PageHeader from "@/components/layout/page-header";

const Blog = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedPosts = showAll ? blogPosts : blogPosts.slice(0, 6);

  return (
    <section className="py-20 pt-36 bg-cyber-dark/50 relative z-10">
      <div className="container mx-auto px-6">
        <PageHeader
          kicker="Intel Feed"
          title={<>BLOG <span className="text-neon-cyan text-glow-cyan">& WRITEUPS</span></>}
          description="Technical writeups, CTF solutions, and cybersecurity insights"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {blogPosts.length > 6 && (
          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center clip-tag px-8 py-3 bg-gradient-to-r from-matrix-green to-neon-cyan text-cyber-darker font-hud font-semibold tracking-widest text-sm hover:animate-glow transition-all duration-300"
            >
              {showAll ? "// COLLAPSE LOGS" : "// LOAD FULL ARCHIVE"}
              <i className={`fas ${showAll ? "fa-arrow-up" : "fa-arrow-right"} ml-2`}></i>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
