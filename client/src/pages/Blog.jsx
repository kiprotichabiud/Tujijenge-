import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import { 
  BookOpen, Calendar, User, ArrowRight, Search, 
  Filter, Clock, Tag, ChevronLeft, ChevronRight
} from "lucide-react";

// Enhanced dummy blogs with more content and categories
const allBlogs = [
  {
    id: 1,
    title: "Why Short Courses Matter in Today's Job Market",
    author: "Abiud Kiprotich",
    content:
      "Short courses offer flexible and focused learning experiences to improve practical skills and boost careers quickly. In our fast-changing economy, these targeted programs help professionals stay competitive without the time commitment of traditional degrees. Research shows that employers increasingly value specific skills over general degrees, making short courses an excellent investment.",
    image: "/api/placeholder/600/400",
    date: "May 15, 2024",
    readTime: "4 min read",
    category: "Education",
    tags: ["Career Development", "Professional Growth", "Skills Training"]
  },
  {
    id: 2,
    title: "Community Empowerment Through Vocational Skills",
    author: "Jane Mwangi",
    content:
      "Empowering youth through skills like hairdressing, tailoring, and carpentry transforms entire communities by creating sustainable livelihoods. Our programs have helped reduce unemployment by 40% in participating neighborhoods through practical skills training. The ripple effect extends to improved community economic stability and reduced social problems.",
    image: "/api/placeholder/600/400",
    date: "June 2, 2024",
    readTime: "6 min read",
    category: "Community",
    tags: ["Youth Empowerment", "Vocational Training", "Economic Development"]
  },
  {
    id: 3,
    title: "The Future of Tech Training in Africa",
    author: "Daniel Otieno",
    content:
      "Tech training is revolutionizing education in Africa, providing global opportunities to youth through coding bootcamps and digital skills programs. With the continent's growing tech ecosystem, these skills are becoming the new currency for economic mobility. African tech startups raised over $4 billion in funding last year, creating thousands of new jobs requiring digital skills.",
    image: "/api/placeholder/600/400",
    date: "June 18, 2024",
    readTime: "5 min read",
    category: "Technology",
    tags: ["EdTech", "Digital Skills", "African Innovation"]
  },
  {
    id: 4,
    title: "From Tailor to Entrepreneur: Mary's Journey",
    author: "Grace Kamau",
    content:
      "Mary Wanjiku transformed her tailoring skills from our program into a thriving business employing seven people in her community. Her story demonstrates how vocational training paired with entrepreneurship coaching can create sustainable businesses. 'The skills I learned changed not just my life but my entire family's future,' says Mary.",
    image: "/api/placeholder/600/400",
    date: "May 28, 2024",
    readTime: "7 min read",
    category: "Success Stories",
    tags: ["Entrepreneurship", "Women Empowerment", "Small Business"]
  },
  {
    id: 5,
    title: "Building Resilient Education Systems Post-Pandemic",
    author: "Thomas Odhiambo",
    content:
      "The pandemic revealed critical gaps in our education infrastructure, but also presented opportunities for innovation. This article explores how blended learning models combining traditional classroom experiences with digital platforms are creating more resilient and accessible education systems across East Africa.",
    image: "/api/placeholder/600/400",
    date: "June 25, 2024",
    readTime: "8 min read",
    category: "Education",
    tags: ["Blended Learning", "Education Policy", "Digital Inclusion"]
  },
  {
    id: 6,
    title: "The Power of Community-Led Development Projects",
    author: "Esther Njeri",
    content:
      "When communities lead their own development initiatives, sustainability and success rates improve dramatically. This article examines five community-led projects in rural Kenya that have achieved remarkable results by involving local leadership from the planning stages through implementation and beyond.",
    image: "/api/placeholder/600/400",
    date: "July 3, 2024",
    readTime: "6 min read",
    category: "Community",
    tags: ["Rural Development", "Sustainability", "Leadership"]
  }
];

const BlogCard = ({ blog }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all overflow-hidden flex flex-col h-full"
    >
      <div className="relative overflow-hidden h-48">
        <motion.img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
          initial={{ scale: 1 }}
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className="bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded-full">
            {blog.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
          <div className="flex items-center">
            <User className="w-4 h-4 mr-1" />
            <span>{blog.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{blog.date}</span>
          </div>
        </div>
        
        <h2 className="text-xl font-bold mb-3 text-gray-800 line-clamp-2">{blog.title}</h2>
        <p className="text-gray-600 mb-4 line-clamp-3">{blog.content}</p>
        
        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.tags.slice(0, 2).map((tag, index) => (
              <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {tag}
              </span>
            ))}
            {blog.tags.length > 2 && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                +{blog.tags.length - 2}
              </span>
            )}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              <span>{blog.readTime}</span>
            </div>
            <motion.button
              whileHover={{ x: 5 }}
              className="flex items-center text-blue-600 font-medium text-sm"
            >
              Read more <ArrowRight className="w-4 h-4 ml-1" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// New Featured Blog component
const FeaturedBlog = ({ blog }) => {
  return (
    <div className="relative overflow-hidden rounded-xl shadow-xl mb-12 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="md:flex">
        <div className="md:w-1/2 h-64 md:h-auto relative">
          <img 
            src={blog.image} 
            alt={blog.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
        </div>
        <div className="md:w-1/2 p-8 text-white">
          <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium mb-4">
            Featured Post
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">{blog.title}</h2>
          <p className="mb-6 opacity-90 line-clamp-3 md:line-clamp-4">{blog.content}</p>
          
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="font-medium">{blog.author}</p>
              <p className="text-sm opacity-75">{blog.date}</p>
            </div>
          </div>
          
          <button className="bg-white text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-lg flex items-center">
            Read Article <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

// New pagination component
const Pagination = ({ currentPage, totalPages, setCurrentPage }) => {
  return (
    <div className="flex items-center justify-center space-x-2 mt-12">
      <button 
        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
        disabled={currentPage <= 1}
        className={`p-2 rounded-md ${currentPage <= 1 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrentPage(index + 1)}
          className={`w-10 h-10 rounded-md ${
            currentPage === index + 1
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          {index + 1}
        </button>
      ))}
      
      <button 
        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
        disabled={currentPage >= totalPages}
        className={`p-2 rounded-md ${currentPage >= totalPages ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'}`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredBlogs, setFilteredBlogs] = useState(allBlogs);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  const ITEMS_PER_PAGE = 3;
  const categories = ["All", "Education", "Community", "Technology", "Success Stories"];

  // Featured blog is the most recent one
  const featuredBlog = allBlogs.reduce((newest, blog) => {
    return new Date(blog.date) > new Date(newest.date) ? blog : newest;
  }, allBlogs[0]);

  // Filter and search logic
  useEffect(() => {
    let result = [...allBlogs];
    
    // Filter by category
    if (activeCategory !== "All") {
      result = result.filter(blog => blog.category === activeCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        blog =>
          blog.title.toLowerCase().includes(query) ||
          blog.content.toLowerCase().includes(query) ||
          blog.author.toLowerCase().includes(query) ||
          blog.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    setFilteredBlogs(result);
    setCurrentPage(1); // Reset to first page when filters change
  }, [activeCategory, searchQuery]);

  // Calculate pagination
  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / ITEMS_PER_PAGE));
  const currentBlogs = filteredBlogs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Animation variants for better performance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Blog</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Insights, stories and updates from the Tujijenge community
          </p>
        </motion.div>

        {/* Featured Blog */}
        <FeaturedBlog blog={featuredBlog} />

        {/* Search and Filter Bar */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-1/2">
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
              isSearchFocused ? 'text-blue-600' : 'text-gray-400'
            }`} size={18} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className={`pl-10 pr-4 py-2 w-full rounded-lg border ${
                isSearchFocused ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200'
              } focus:outline-none transition-all`}
            />
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end gap-2 w-full md:w-auto">
            <div className="flex items-center mr-2 text-sm text-gray-500">
              <Filter className="w-4 h-4 mr-1" />
              <span>Filter:</span>
            </div>
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results info */}
        <div className="mb-6 text-sm text-gray-500">
          Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? 'result' : 'results'}
          {activeCategory !== "All" && ` in ${activeCategory}`}
          {searchQuery && ` for "${searchQuery}"`}
        </div>

        {filteredBlogs.length === 0 ? (
          <div className="text-center py-12">
            <div className="mb-4 w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">No articles found</h3>
            <p className="text-gray-500">
              Try adjusting your search or filter to find what you're looking for
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-4 text-blue-600 font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {currentBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {filteredBlogs.length > 0 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        )}

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-20 bg-blue-50 rounded-2xl p-8 md:p-12"
        >
          <div className="md:flex items-center justify-between">
            <div className="md:w-1/2 mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Stay Updated</h3>
              <p className="text-gray-600">
                Subscribe to our newsletter to receive the latest updates, stories, and insights straight to your inbox.
              </p>
            </div>
            <div className="md:w-1/2">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-grow px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogPage;